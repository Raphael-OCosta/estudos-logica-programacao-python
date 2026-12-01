"""Confere as suas soluções da pasta praticar/ com os testes de cada exercício.

  python verificar.py ini01        -> confere um exercício
  python verificar.py              -> confere todos os que você já começou
"""
import json
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
TESTES = json.loads((RAIZ / "ferramentas" / "testes.json").read_text(encoding="utf-8"))


def normalizar(s):
    return "\n".join(l.rstrip() for l in s.strip("\n").splitlines()).strip("\n")


def arquivo(ident):
    achados = list((RAIZ / "praticar").glob(f"*/{ident}_*.py"))
    return achados[0] if achados else None


def comecado(arq):
    texto = arq.read_text(encoding="utf-8")
    corpo = texto.split('"""', 2)[-1]
    return corpo.strip() != ""


def conferir(ident, detalhar=True):
    arq = arquivo(ident)
    if arq is None:
        print(f"{ident}: arquivo não encontrado em praticar/")
        return False
    info = TESTES[ident]
    certos = 0
    for entrada, esperado in info["testes"]:
        try:
            r = subprocess.run([sys.executable, "-X", "utf8", str(arq)], input=entrada + "\n", capture_output=True,
                               text=True, encoding="utf-8", timeout=10)
            saida, erro = r.stdout, r.stderr.strip()
        except subprocess.TimeoutExpired:
            saida, erro = "", "tempo esgotado (laço infinito?)"
        if normalizar(saida) == normalizar(esperado):
            certos += 1
        elif detalhar:
            print(f"  entrada:\n    " + "\n    ".join(entrada.splitlines() or ["(nenhuma)"]))
            print(f"  esperado:\n    " + "\n    ".join(esperado.splitlines() or ["(vazio)"]))
            print(f"  obtido:\n    " + "\n    ".join(saida.strip("\n").splitlines() or ["(vazio)"]))
            if erro:
                print("  erro: " + erro.splitlines()[-1])
            print()
    ok = certos == len(info["testes"])
    print(f"{ident} {info['titulo']}: {'OK' if ok else 'FALTA'} ({certos}/{len(info['testes'])} testes)")
    return ok


if len(sys.argv) > 1:
    for ident in sys.argv[1:]:
        conferir(ident.lower())
else:
    feitos = [i for i in TESTES if (a := arquivo(i)) and comecado(a)]
    if not feitos:
        print("Nenhum exercício começado ainda em praticar/.")
    oks = sum(conferir(i, detalhar=False) for i in feitos)
    print(f"\n{oks} de {len(TESTES)} exercícios resolvidos ({len(feitos)} começados).")
