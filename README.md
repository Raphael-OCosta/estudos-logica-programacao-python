# Desafios de Lógica em Python

> Você não fica bom em lógica de programação só estudando: o que conta é **praticar**.

Curso prático no formato de um site simples de desafios. Cada cartão tem o enunciado, um exemplo de entrada e saída e os botões **Dica** e **Ver solução**. O modo **Complete o código** transforma as partes-chave da solução em lacunas para você completar e verificar. Em vez de 10 exercícios, são **162**, em três níveis, todos com a solução **testada automaticamente** (357 testes).

| Nível | Temas | Desafios |
|---|---|---|
| Iniciante | entrada e contas, decisões, laços, textos | 62 |
| Intermediário | listas, funções, dicionários e conjuntos, textos, matrizes | 55 |
| Avançado | recursão, algoritmos clássicos, simulações, classes, problemas de entrevista | 45 |

## Como usar

1. Abra `site/index.html` no navegador e deixe ao lado do VS Code (tela dividida).
2. Resolva cada desafio no arquivo correspondente de `praticar/` (ex.: `praticar/1_iniciante/ini01_ola_nome.py`).
3. Confira no terminal:

```powershell
python verificar.py ini01
```

O corretor roda o seu código com todos os testes do desafio e mostra a diferença entre o esperado e o obtido. Sem argumento, `python verificar.py` mostra o seu progresso geral.

4. Use **Dica** quando travar, **Ver solução** só no final, e o modo **Complete o código** para revisar.
5. Marque **Concluído**: a barra de progresso fica salva no navegador.

O [Guia de Estudos (PDF)](Guia_de_Estudos.pdf) traz a rotina sugerida.

## Para criar mais desafios

Os desafios ficam em `exercicios/*.py`, com o formato `(tema, título, enunciado, testes, dica, solução)`. O que estiver entre `⟦ ⟧` na solução vira lacuna. Depois de editar:

```powershell
python ferramentas/construir.py
```

O script roda cada solução com os testes e só gera o site (`site/dados.js`) e os arquivos de `praticar/` se tudo passar. Os arquivos de `praticar/` que você já começou nunca são sobrescritos. O `PROMPTS.md` traz os pedidos prontos para a IA gerar mais desafios nesse formato.

## Licença

Conteúdo autoral, sob licença [MIT](LICENSE).
