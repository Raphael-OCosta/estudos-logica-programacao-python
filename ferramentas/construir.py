"""Valida todos os exercícios e gera site/dados.js.

Para cada exercício, a solução (sem as marcas de lacuna) roda com cada entrada de teste
e a saída precisa bater com a esperada. Só então o exercício entra no site.

Uso (na raiz):  python ferramentas/construir.py
"""
import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
NIVEIS = [("iniciante", "Iniciante"), ("intermediario", "Intermediário"), ("avancado", "Avançado"), ("profissional", "Profissional")]
LACUNA = re.compile(r"⟦(.*?)⟧", re.S)


def carregar(nivel):
    """Junta os exercícios de exercicios/<nivel>.py e das partes exercicios/<nivel>_2.py, _3.py... (nessa ordem).

    Os ids seguem a ordem; por isso exercícios novos sempre entram no fim da última parte.
    """
    arquivos = [RAIZ / "exercicios" / f"{nivel}.py"] + sorted((RAIZ / "exercicios").glob(f"{nivel}_*.py"))
    lista = []
    for arq in arquivos:
        if not arq.exists():
            continue
        spec = importlib.util.spec_from_file_location(arq.stem, arq)
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        lista += m.EXERCICIOS
    return lista


def normalizar(s):
    return "\n".join(l.rstrip() for l in s.strip("\n").splitlines()).strip("\n")


def rodar(codigo, entrada):
    r = subprocess.run([sys.executable, "-I", "-X", "utf8", "-c", codigo], input=entrada + "\n", capture_output=True,
                       text=True, encoding="utf-8", timeout=20)
    return r.stdout, r.stderr


def partes(sol):
    """Divide a solução em [texto, lacuna, texto, lacuna, ...]."""
    return LACUNA.split(sol)


todos, erros = [], []
for chave, rotulo in NIVEIS:
    for k, (tema, titulo, enunciado, testes, dica, sol) in enumerate(carregar(chave), 1):
        codigo = LACUNA.sub(lambda m: m.group(1), sol)
        if "⟦" in codigo or "⟧" in codigo:
            erros.append(f"{titulo}: marca de lacuna sem fechar")
        if not LACUNA.search(sol):
            erros.append(f"{titulo}: solução sem lacunas")
        for entrada, esperado in testes:
            try:
                saida, err = rodar(codigo, entrada)
            except subprocess.TimeoutExpired:
                erros.append(f"{titulo}: tempo esgotado com a entrada {entrada!r}")
                continue
            if normalizar(saida) != normalizar(esperado):
                erros.append(f"{titulo}: entrada {entrada!r}\n   esperado {esperado!r}\n   obtido   {saida!r} {err.strip()[-200:]}")
        todos.append({"id": f"{chave[:3]}{k:02d}", "nivel": rotulo, "tema": tema, "titulo": titulo,
                      "enunciado": enunciado, "entrada": testes[0][0], "saida": testes[0][1],
                      "testes": len(testes), "dica": dica, "solucao": codigo, "partes": partes(sol)})

titulos = [e["titulo"] for e in todos]
erros += [f"título repetido: {t}" for t in sorted({t for t in titulos if titulos.count(t) > 1})]

if erros:
    print(f"{len(erros)} problema(s):")
    print("\n".join(erros))
    sys.exit(1)

destino = RAIZ / "site" / "dados.js"
destino.write_text("window.EXERCICIOS = " + json.dumps(todos, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
por_nivel = {r: sum(e["nivel"] == r for e in todos) for _, r in NIVEIS}
print(f"OK: {len(todos)} exercícios validados ({por_nivel}); {sum(e['testes'] for e in todos)} testes; "
      f"{sum(len(e['partes']) // 2 for e in todos)} lacunas -> {destino}")

# ---------- testes para o verificar.py e arquivos de prática para o VS Code ----------
import unicodedata

testes = {}
for chave, rotulo in NIVEIS:
    for k, (tema, titulo, enunciado, ts, dica, sol) in enumerate(carregar(chave), 1):
        testes[f"{chave[:3]}{k:02d}"] = {"titulo": titulo, "testes": ts}
(RAIZ / "ferramentas" / "testes.json").write_text(json.dumps(testes, ensure_ascii=False, indent=1), encoding="utf-8")
# o editor do site roda o código do aluno no navegador com os mesmos testes
(RAIZ / "site" / "testes.js").write_text(
    "window.TESTES = " + json.dumps({k: v["testes"] for k, v in testes.items()}, ensure_ascii=False) + ";\n", encoding="utf-8")


def slug(t):
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "_", t.lower()).strip("_")[:40]


novos = 0
for e in todos:
    pasta = RAIZ / "praticar" / {"Iniciante": "1_iniciante", "Intermediário": "2_intermediario", "Avançado": "3_avancado", "Profissional": "4_profissional"}[e["nivel"]]
    pasta.mkdir(parents=True, exist_ok=True)
    arq = pasta / f"{e['id']}_{slug(e['titulo'])}.py"
    if arq.exists():
        continue
    exemplo_ent = "\n".join("    " + l for l in (e["entrada"] or "(nenhuma)").splitlines()) or "    (nenhuma)"
    exemplo_sai = "\n".join("    " + l for l in (e["saida"] or "(vazia)").splitlines()) or "    (vazia)"
    arq.write_text(f'''"""{e['id']} · {e['titulo']} ({e['nivel']} · {e['tema']})

{e['enunciado'].replace('`', '')}

Exemplo
  Entrada:
{exemplo_ent}
  Saída:
{exemplo_sai}

Escreva a sua solução abaixo e confira com:  python verificar.py {e['id']}
(Dica e solução estão no site: site/index.html)
"""

''', encoding="utf-8")
    novos += 1
print(f"praticar/: {novos} arquivo(s) novo(s); testes.json com {len(testes)} exercícios")
