# Desafios de Lógica em Python

> Você não fica bom em lógica de programação só estudando: o que conta é **praticar**.

Curso prático no formato de um site simples de desafios. Cada cartão tem o enunciado, um exemplo de entrada e saída e os botões **Dica** e **Ver solução**. O modo **Complete o código** transforma as partes-chave da solução em lacunas para você completar e verificar. Em vez de 10 exercícios, são **305**, em quatro níveis, todos com a solução **testada automaticamente** (649 testes).

**Abra no navegador:** https://raphael-ocosta.github.io/estudos-logica-programacao-python/

| Nível | Temas | Desafios |
|---|---|---|
| Iniciante | entrada e contas, decisões, laços, textos | 93 |
| Intermediário | listas, funções, dicionários e conjuntos, textos, matrizes | 94 |
| Avançado | recursão, algoritmos clássicos, simulações, classes, problemas de entrevista | 69 |
| Profissional | técnicas (dois ponteiros, janela deslizante, prefixos, hash), estruturas de dados, grafos, programação dinâmica, backtracking, bits, parsing | 49 |

## O caminho até o nível profissional

1. **Iniciante:** traduzir um problema em entrada → processamento → saída; decisões e laços sem travar.
2. **Intermediário:** organizar dados (listas, dicionários, matrizes) e quebrar o problema em funções.
3. **Avançado:** pensar recursivamente e conhecer os algoritmos clássicos (busca, ordenação, pilha, BFS, DP simples).
4. **Profissional:** escolher a técnica certa pelo custo (O(n) em vez de O(n²)), usar a estrutura de dados certa e resolver problemas de entrevista técnica.

Suba de nível quando resolver cerca de 80% dos desafios do nível atual **sem olhar a solução**.

## Como usar

**No navegador (mais simples):** abra o link acima. Cada desafio tem o campo **Seu código**: escreva a solução em Python e clique em **Rodar testes** (ou Ctrl+Enter). O Python roda no próprio navegador (Pyodide) e mostra, teste a teste, a entrada, a saída esperada, a saída do seu código e o erro com a linha, se houver. Quando todos passam, o desafio é marcado como concluído. O código que você digitou fica salvo no navegador.

**No VS Code (opcional):**

1. Resolva cada desafio no arquivo correspondente de `praticar/` (ex.: `praticar/1_iniciante/ini01_ola_nome.py`).
2. Confira no terminal:

```powershell
python verificar.py ini01
```

O corretor roda o seu código com os mesmos testes do site. Sem argumento, `python verificar.py` mostra o seu progresso geral.

Use **Dica** quando travar, **Ver solução** só no final e o modo **Complete o código** para revisar.

O [Guia de Estudos (PDF)](Guia_de_Estudos.pdf) traz a rotina sugerida.

## Para criar mais desafios

Os desafios ficam em `exercicios/*.py`, com o formato `(tema, título, enunciado, testes, dica, solução)`. O que estiver entre `⟦ ⟧` na solução vira lacuna. Depois de editar:

```powershell
python ferramentas/construir.py
```

O script roda cada solução com os testes e só gera o site (`site/dados.js` e `site/testes.js`) e os arquivos de `praticar/` se tudo passar. Os arquivos de `praticar/` que você já começou nunca são sobrescritos. O `PROMPTS.md` traz os pedidos prontos para a IA gerar mais desafios nesse formato.

## Licença

Conteúdo autoral, sob licença [MIT](LICENSE).
