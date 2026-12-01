"""Gera Guia_de_Estudos.pdf (HTML impresso pelo Edge em modo headless)."""
import json
import subprocess
import tempfile
from collections import Counter
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
dados = json.loads((RAIZ / "site" / "dados.js").read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";"))
por_tema = Counter((e["nivel"], e["tema"]) for e in dados)
linhas = "".join(f"<tr><td>{n}</td><td>{t}</td><td>{q}</td></tr>" for (n, t), q in por_tema.items())

html = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
body {{ font: 11pt/1.5 'Segoe UI', sans-serif; color: #1c2230; margin: 0 18mm; }}
h1 {{ font-size: 22pt; margin: 14mm 0 2mm; color: #23407a; }} h2 {{ color: #23407a; margin-top: 8mm; }}
.lema {{ background: #eef3fb; border-left: 4px solid #5b8def; padding: 8px 12px; }}
table {{ border-collapse: collapse; width: 100%; font-size: 10pt; }} td, th {{ border: 1px solid #cfd6e3; padding: 4px 8px; text-align: left; }}
th {{ background: #eef3fb; }} code {{ background: #f1f3f7; padding: 1px 4px; border-radius: 3px; }}
.box {{ border: 1px solid #cfd6e3; border-radius: 6px; padding: 8px 12px; margin: 8px 0; }}
</style></head><body>
<h1>Desafios de Lógica em Python</h1>
<p class="lema">Você não fica bom em lógica de programação só estudando: o que conta é praticar. Este curso segue o método
do vídeo: um site simples de desafios, com dica, solução e um modo de lacunas para completar o código.
Aqui são {len(dados)} desafios em quatro níveis, do iniciante ao profissional, todos com a solução testada.</p>
<p><b>Link do site:</b> https://raphael-ocosta.github.io/estudos-logica-programacao-python/ (ou abra <code>site/index.html</code> no computador).</p>

<h2>O caminho até o nível profissional</h2>
<ol>
<li><b>Iniciante:</b> traduzir um problema em entrada, processamento e saída; decisões e laços sem travar.</li>
<li><b>Intermediário:</b> organizar dados (listas, dicionários, matrizes) e quebrar o problema em funções.</li>
<li><b>Avançado:</b> pensar recursivamente e dominar os algoritmos clássicos (busca, ordenação, pilha, BFS, DP simples).</li>
<li><b>Profissional:</b> escolher a técnica pelo custo (O(n) em vez de O(n²)), usar a estrutura de dados certa e resolver problemas de entrevista técnica.</li>
</ol>

<h2>Como estudar</h2>
<ol>
<li>Abra <code>site/index.html</code> no navegador (dois cliques) e deixe ao lado do VS Code, com a tela dividida, como no vídeo.</li>
<li>Leia o desafio e o exemplo. Tente resolver <b>sozinho</b> no arquivo correspondente da pasta <code>praticar/</code>.</li>
<li>Confira no terminal do VS Code: <code>python verificar.py ini01</code>. O corretor roda o seu código com todos os testes
e mostra a diferença quando algo não bate.</li>
<li>Travou? Clique em <b>Dica</b>. Só depois de tentar de verdade, use <b>Ver solução</b> e compare com a sua.</li>
<li>Para fixar, troque para <b>Complete o código</b>: as partes-chave da solução viram lacunas.
<b>Verificar</b> pinta de verde o que está certo e de vermelho o que está errado.</li>
<li>Marque <b>Concluído</b>. A barra de progresso fica salva no navegador. <code>python verificar.py</code> sem número
mostra quantos você já resolveu nos arquivos.</li>
</ol>
<div class="box"><b>Rotina sugerida:</b> 5 desafios por dia no nível atual. Suba de nível quando resolver 80% sem olhar a solução.
Uma vez por semana, refaça no modo de lacunas os desafios em que precisou da dica.</div>

<h2>O que tem em cada nível</h2>
<table><tr><th>Nível</th><th>Tema</th><th>Desafios</th></tr>{linhas}</table>

<h2>Quer mais?</h2>
<p>O arquivo <code>PROMPTS.md</code> traz os pedidos para a IA (Claude Code) gerar mais desafios no mesmo formato, mudar o nível ou
criar outros modos de treino. Para entrar no site com teste automático, cada desafio novo vai para <code>exercicios/*.py</code>, e o
<code>python ferramentas/construir.py</code> só aceita o desafio se a solução passar nos testes.</p>
</body></html>"""

with tempfile.TemporaryDirectory() as tmp:
    arq = Path(tmp) / "guia.html"
    arq.write_text(html, encoding="utf-8")
    edge = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
    pdf = RAIZ / "Guia_de_Estudos.pdf"
    subprocess.run([edge, "--headless=new", "--disable-gpu", f"--user-data-dir={Path(tmp) / 'perfil'}", "--no-pdf-header-footer",
                    f"--print-to-pdf={pdf}", arq.as_uri()], check=True, capture_output=True, timeout=120)
print("Guia gerado:", pdf, pdf.exists())
