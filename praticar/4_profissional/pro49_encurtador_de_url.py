"""pro49 · Encurtador de URL (Profissional · Parsing e projeto)

Mapeie URLs para códigos curtos em base 62 a partir do contador 1000 (0-9a-zA-Z). Comandos: curto URL (mostra o código; a mesma URL devolve o mesmo código), longo CODIGO (mostra a URL ou nao existe) e fim.

Exemplo
  Entrada:
    curto https://a.com
    curto https://b.com
    curto https://a.com
    longo g9
    longo zz
    fim
  Saída:
    g8
    g9
    g8
    https://b.com
    nao existe

Escreva a sua solução abaixo e confira com:  python verificar.py pro49
(Dica e solução estão no site: site/index.html)
"""

