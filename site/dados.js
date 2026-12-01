window.EXERCICIOS = [
 {
  "id": "ini01",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Olá, nome",
  "enunciado": "Leia um nome e mostre `Olá, <nome>!`.",
  "entrada": "Ana",
  "saida": "Olá, Ana!",
  "testes": 2,
  "dica": "Use uma f-string: f\"Olá, {nome}!\".",
  "solucao": "nome = input()\nprint(f\"Olá, {nome}!\")",
  "partes": [
   "nome = ",
   "input()",
   "\nprint(",
   "f\"Olá, {nome}!\"",
   ")"
  ]
 },
 {
  "id": "ini02",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Soma de dois números",
  "enunciado": "Leia dois inteiros (um por linha) e mostre a soma.",
  "entrada": "3\n4",
  "saida": "7",
  "testes": 2,
  "dica": "input() devolve texto: converta com int().",
  "solucao": "a = int(input())\nb = int(input())\nprint(a + b)",
  "partes": [
   "a = ",
   "int",
   "(input())\nb = int(input())\nprint(",
   "a + b",
   ")"
  ]
 },
 {
  "id": "ini03",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Dobro e triplo",
  "enunciado": "Leia um inteiro e mostre o dobro e o triplo, um por linha.",
  "entrada": "5",
  "saida": "10\n15",
  "testes": 2,
  "dica": "Dois print, um com n * 2 e outro com n * 3.",
  "solucao": "n = int(input())\nprint(n * 2)\nprint(n * 3)",
  "partes": [
   "n = int(input())\nprint(",
   "n * 2",
   ")\nprint(",
   "n * 3",
   ")"
  ]
 },
 {
  "id": "ini04",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Média de três notas",
  "enunciado": "Leia três notas (use ponto para as casas decimais) e mostre a média com 1 casa decimal.",
  "entrada": "7\n8\n9",
  "saida": "8.0",
  "testes": 2,
  "dica": "Use float() e formate com f\"{media:.1f}\".",
  "solucao": "a = float(input())\nb = float(input())\nc = float(input())\nmedia = (a + b + c) / 3\nprint(f\"{media:.1f}\")",
  "partes": [
   "a = float(input())\nb = float(input())\nc = float(input())\nmedia = ",
   "(a + b + c) / 3",
   "\nprint(f\"{media:",
   ".1f",
   "}\")"
  ]
 },
 {
  "id": "ini05",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Celsius para Fahrenheit",
  "enunciado": "Leia uma temperatura em °C e mostre em °F com 1 casa (F = C × 9/5 + 32).",
  "entrada": "0",
  "saida": "32.0",
  "testes": 2,
  "dica": "Primeiro converta para float, depois aplique a fórmula.",
  "solucao": "c = float(input())\nf = c * 9 / 5 + 32\nprint(f\"{f:.1f}\")",
  "partes": [
   "c = float(input())\nf = ",
   "c * 9 / 5 + 32",
   "\nprint(f\"{f:.1f}\")"
  ]
 },
 {
  "id": "ini06",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Área do retângulo",
  "enunciado": "Leia a base e a altura (inteiros) e mostre a área e o perímetro, um por linha.",
  "entrada": "4\n3",
  "saida": "12\n14",
  "testes": 2,
  "dica": "Perímetro = 2 × (base + altura).",
  "solucao": "b = int(input())\nh = int(input())\nprint(b * h)\nprint(2 * (b + h))",
  "partes": [
   "b = int(input())\nh = int(input())\nprint(",
   "b * h",
   ")\nprint(",
   "2 * (b + h)",
   ")"
  ]
 },
 {
  "id": "ini07",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Divisão inteira e resto",
  "enunciado": "Leia dois inteiros a e b e mostre `a // b` e `a % b`, um por linha.",
  "entrada": "17\n5",
  "saida": "3\n2",
  "testes": 2,
  "dica": "// é a divisão inteira e % é o resto.",
  "solucao": "a = int(input())\nb = int(input())\nprint(a // b)\nprint(a % b)",
  "partes": [
   "a = int(input())\nb = int(input())\nprint(a ",
   "//",
   " b)\nprint(a ",
   "%",
   " b)"
  ]
 },
 {
  "id": "ini08",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Segundos para hh:mm:ss",
  "enunciado": "Leia um total de segundos e mostre no formato `hh:mm:ss` com dois dígitos.",
  "entrada": "3661",
  "saida": "01:01:01",
  "testes": 3,
  "dica": "horas = s // 3600; minutos = (s % 3600) // 60; segundos = s % 60. Use :02d.",
  "solucao": "s = int(input())\nh = s // 3600\nm = (s % 3600) // 60\nseg = s % 60\nprint(f\"{h:02d}:{m:02d}:{seg:02d}\")",
  "partes": [
   "s = int(input())\nh = s // ",
   "3600",
   "\nm = (s % 3600) // ",
   "60",
   "\nseg = s % 60\nprint(f\"{h:",
   "02d",
   "}:{m:02d}:{seg:02d}\")"
  ]
 },
 {
  "id": "ini09",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Troco em moedas",
  "enunciado": "Leia um valor inteiro em centavos e mostre quantas moedas de 50, 25, 10, 5 e 1 centavo formam o troco com o menor número de moedas (uma linha por moeda, no formato `50: q`).",
  "entrada": "88",
  "saida": "50: 1\n25: 1\n10: 1\n5: 0\n1: 3",
  "testes": 2,
  "dica": "Para cada moeda, da maior para a menor: q = valor // moeda; valor = valor % moeda.",
  "solucao": "valor = int(input())\nfor moeda in [50, 25, 10, 5, 1]:\n    q = valor // moeda\n    valor = valor % moeda\n    print(f\"{moeda}: {q}\")",
  "partes": [
   "valor = int(input())\nfor moeda in [50, 25, 10, 5, 1]:\n    q = valor ",
   "//",
   " moeda\n    valor = valor ",
   "%",
   " moeda\n    print(f\"{moeda}: {q}\")"
  ]
 },
 {
  "id": "ini10",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Último dígito",
  "enunciado": "Leia um inteiro positivo e mostre o último dígito e o número sem ele, um por linha.",
  "entrada": "1234",
  "saida": "4\n123",
  "testes": 2,
  "dica": "O último dígito é n % 10; o resto do número é n // 10.",
  "solucao": "n = int(input())\nprint(n % 10)\nprint(n // 10)",
  "partes": [
   "n = int(input())\nprint(n ",
   "% 10",
   ")\nprint(n ",
   "// 10",
   ")"
  ]
 },
 {
  "id": "ini11",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Par ou ímpar",
  "enunciado": "Leia um inteiro e diga se ele é `par` ou `impar`.",
  "entrada": "7",
  "saida": "impar",
  "testes": 3,
  "dica": "Use o operador % (resto da divisão) por 2.",
  "solucao": "n = int(input())\nif n % 2 == 0:\n    print(\"par\")\nelse:\n    print(\"impar\")",
  "partes": [
   "n = int(input())\nif n ",
   "% 2 == 0",
   ":\n    print(\"par\")\n",
   "else",
   ":\n    print(\"impar\")"
  ]
 },
 {
  "id": "ini12",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Positivo, negativo ou zero",
  "enunciado": "Leia um inteiro e mostre `positivo`, `negativo` ou `zero`.",
  "entrada": "5",
  "saida": "positivo",
  "testes": 3,
  "dica": "Use if / elif / else.",
  "solucao": "n = int(input())\nif n > 0:\n    print(\"positivo\")\nelif n < 0:\n    print(\"negativo\")\nelse:\n    print(\"zero\")",
  "partes": [
   "n = int(input())\nif n > 0:\n    print(\"positivo\")\n",
   "elif",
   " n < 0:\n    print(\"negativo\")\nelse:\n    print(",
   "\"zero\"",
   ")"
  ]
 },
 {
  "id": "ini13",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Maior de dois",
  "enunciado": "Leia dois inteiros e mostre o maior (sem usar max).",
  "entrada": "3\n9",
  "saida": "9",
  "testes": 3,
  "dica": "Compare a com b e guarde o maior numa variável.",
  "solucao": "a = int(input())\nb = int(input())\nif a >= b:\n    maior = a\nelse:\n    maior = b\nprint(maior)",
  "partes": [
   "a = int(input())\nb = int(input())\nif a ",
   ">=",
   " b:\n    maior = a\nelse:\n    maior = ",
   "b",
   "\nprint(maior)"
  ]
 },
 {
  "id": "ini14",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Maior de três",
  "enunciado": "Leia três números e mostre o maior deles, sem usar a função max().",
  "entrada": "4\n9\n2",
  "saida": "9",
  "testes": 3,
  "dica": "Comece supondo que o primeiro é o maior e compare com os outros dois.",
  "solucao": "a = int(input())\nb = int(input())\nc = int(input())\nmaior = a\nif b > maior:\n    maior = b\nif c > maior:\n    maior = c\nprint(maior)",
  "partes": [
   "a = int(input())\nb = int(input())\nc = int(input())\nmaior = a\nif b > ",
   "maior",
   ":\n    maior = b\nif ",
   "c > maior",
   ":\n    maior = c\nprint(maior)"
  ]
 },
 {
  "id": "ini15",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Aprovado ou reprovado",
  "enunciado": "Leia a média de um aluno: até 4.9 `reprovado`, de 5 até 6.9 `recuperacao`, a partir de 7 `aprovado`.",
  "entrada": "8.5",
  "saida": "aprovado",
  "testes": 4,
  "dica": "Teste do maior limite para o menor com if/elif/else.",
  "solucao": "m = float(input())\nif m >= 7:\n    print(\"aprovado\")\nelif m >= 5:\n    print(\"recuperacao\")\nelse:\n    print(\"reprovado\")",
  "partes": [
   "m = float(input())\nif m >= ",
   "7",
   ":\n    print(\"aprovado\")\nelif m >= ",
   "5",
   ":\n    print(\"recuperacao\")\nelse:\n    print(\"reprovado\")"
  ]
 },
 {
  "id": "ini16",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Ano bissexto",
  "enunciado": "Leia um ano e diga `sim` se for bissexto, senão `nao` (divisível por 4 e não por 100, ou divisível por 400).",
  "entrada": "2024",
  "saida": "sim",
  "testes": 4,
  "dica": "(ano % 4 == 0 and ano % 100 != 0) or ano % 400 == 0.",
  "solucao": "ano = int(input())\nif (ano % 4 == 0 and ano % 100 != 0) or ano % 400 == 0:\n    print(\"sim\")\nelse:\n    print(\"nao\")",
  "partes": [
   "ano = int(input())\nif (ano % 4 == 0 ",
   "and",
   " ano % 100 != 0) ",
   "or",
   " ano % 400 == 0:\n    print(\"sim\")\nelse:\n    print(\"nao\")"
  ]
 },
 {
  "id": "ini17",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Faixa etária",
  "enunciado": "Leia a idade: menos de 12 `crianca`, de 12 a 17 `adolescente`, de 18 a 59 `adulto`, 60 ou mais `idoso`.",
  "entrada": "8",
  "saida": "crianca",
  "testes": 4,
  "dica": "Uma cadeia de if/elif com <.",
  "solucao": "i = int(input())\nif i < 12:\n    print(\"crianca\")\nelif i < 18:\n    print(\"adolescente\")\nelif i < 60:\n    print(\"adulto\")\nelse:\n    print(\"idoso\")",
  "partes": [
   "i = int(input())\nif i < 12:\n    print(\"crianca\")\nelif i < ",
   "18",
   ":\n    print(\"adolescente\")\nelif i < ",
   "60",
   ":\n    print(\"adulto\")\nelse:\n    print(\"idoso\")"
  ]
 },
 {
  "id": "ini18",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Triângulo existe?",
  "enunciado": "Leia três lados e diga `sim` se formam um triângulo (cada lado menor que a soma dos outros dois), senão `nao`.",
  "entrada": "3\n4\n5",
  "saida": "sim",
  "testes": 3,
  "dica": "As três condições precisam valer ao mesmo tempo (and).",
  "solucao": "a = int(input())\nb = int(input())\nc = int(input())\nif a < b + c and b < a + c and c < a + b:\n    print(\"sim\")\nelse:\n    print(\"nao\")",
  "partes": [
   "a = int(input())\nb = int(input())\nc = int(input())\nif a < b + c and b < ",
   "a + c",
   " and ",
   "c < a + b",
   ":\n    print(\"sim\")\nelse:\n    print(\"nao\")"
  ]
 },
 {
  "id": "ini19",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Tipo de triângulo",
  "enunciado": "Leia três lados de um triângulo válido e mostre `equilatero`, `isosceles` ou `escaleno`.",
  "entrada": "3\n3\n3",
  "saida": "equilatero",
  "testes": 4,
  "dica": "Primeiro teste os três iguais; depois, se algum par é igual.",
  "solucao": "a = int(input())\nb = int(input())\nc = int(input())\nif a == b == c:\n    print(\"equilatero\")\nelif a == b or b == c or a == c:\n    print(\"isosceles\")\nelse:\n    print(\"escaleno\")",
  "partes": [
   "a = int(input())\nb = int(input())\nc = int(input())\nif a == b == c:\n    print(\"equilatero\")\nelif a == b ",
   "or",
   " b == c ",
   "or",
   " a == c:\n    print(\"isosceles\")\nelse:\n    print(",
   "\"escaleno\"",
   ")"
  ]
 },
 {
  "id": "ini20",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Calculadora",
  "enunciado": "Leia dois números e um operador (+, -, * ou /), um por linha, e mostre o resultado. Na divisão por zero, mostre `erro`.",
  "entrada": "6\n3\n+",
  "saida": "9.0",
  "testes": 4,
  "dica": "Converta para float e compare o operador como texto.",
  "solucao": "a = float(input())\nb = float(input())\nop = input()\nif op == \"+\":\n    print(a + b)\nelif op == \"-\":\n    print(a - b)\nelif op == \"*\":\n    print(a * b)\nelif b == 0:\n    print(\"erro\")\nelse:\n    print(a / b)",
  "partes": [
   "a = float(input())\nb = float(input())\nop = input()\nif op == \"+\":\n    print(a + b)\nelif op == \"-\":\n    print(a - b)\nelif op == \"*\":\n    print(",
   "a * b",
   ")\nelif ",
   "b == 0",
   ":\n    print(\"erro\")\nelse:\n    print(a / b)"
  ]
 },
 {
  "id": "ini21",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Frete grátis",
  "enunciado": "Leia o valor da compra e a distância em km. O frete é R$ 0 se a compra for de R$ 100 ou mais; senão é R$ 5 até 3 km e R$ 1,50 por km a mais. Mostre o frete com 2 casas.",
  "entrada": "150\n10",
  "saida": "0.00",
  "testes": 3,
  "dica": "Primeiro a regra do frete grátis; depois 5 + max(0, km - 3) * 1.5.",
  "solucao": "valor = float(input())\nkm = float(input())\nif valor >= 100:\n    frete = 0\nelse:\n    frete = 5 + max(0, km - 3) * 1.5\nprint(f\"{frete:.2f}\")",
  "partes": [
   "valor = float(input())\nkm = float(input())\nif valor >= ",
   "100",
   ":\n    frete = 0\nelse:\n    frete = 5 + ",
   "max(0, km - 3)",
   " * 1.5\nprint(f\"{frete:.2f}\")"
  ]
 },
 {
  "id": "ini22",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Múltiplo de 3 e de 5",
  "enunciado": "Leia um inteiro e mostre `ambos`, `3`, `5` ou `nenhum` conforme ele seja múltiplo de 3, de 5, dos dois ou de nenhum.",
  "entrada": "15",
  "saida": "ambos",
  "testes": 4,
  "dica": "Teste o caso \"ambos\" primeiro.",
  "solucao": "n = int(input())\nif n % 3 == 0 and n % 5 == 0:\n    print(\"ambos\")\nelif n % 3 == 0:\n    print(\"3\")\nelif n % 5 == 0:\n    print(\"5\")\nelse:\n    print(\"nenhum\")",
  "partes": [
   "n = int(input())\nif n % 3 == 0 ",
   "and",
   " n % 5 == 0:\n    print(\"ambos\")\nelif n % 3 == 0:\n    print(\"3\")\nelif ",
   "n % 5 == 0",
   ":\n    print(\"5\")\nelse:\n    print(\"nenhum\")"
  ]
 },
 {
  "id": "ini23",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Vogal ou consoante",
  "enunciado": "Leia uma letra e diga `vogal` ou `consoante` (aceite maiúsculas).",
  "entrada": "a",
  "saida": "vogal",
  "testes": 3,
  "dica": "Converta com .lower() e use o operador in.",
  "solucao": "letra = input().lower()\nif letra in \"aeiou\":\n    print(\"vogal\")\nelse:\n    print(\"consoante\")",
  "partes": [
   "letra = input().",
   "lower()",
   "\nif letra ",
   "in",
   " \"aeiou\":\n    print(\"vogal\")\nelse:\n    print(\"consoante\")"
  ]
 },
 {
  "id": "ini24",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Ordenar três números",
  "enunciado": "Leia três inteiros e mostre-os em ordem crescente, separados por espaço, sem usar sort.",
  "entrada": "3\n1\n2",
  "saida": "1 2 3",
  "testes": 3,
  "dica": "Troque de lugar quando estiverem fora de ordem: compare a com b, b com c e de novo a com b.",
  "solucao": "a = int(input())\nb = int(input())\nc = int(input())\nif a > b:\n    a, b = b, a\nif b > c:\n    b, c = c, b\nif a > b:\n    a, b = b, a\nprint(a, b, c)",
  "partes": [
   "a = int(input())\nb = int(input())\nc = int(input())\nif a > b:\n    a, b = ",
   "b, a",
   "\nif b > c:\n    b, c = c, b\nif ",
   "a > b",
   ":\n    a, b = b, a\nprint(a, b, c)"
  ]
 },
 {
  "id": "ini25",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "IMC",
  "enunciado": "Leia peso (kg) e altura (m). Calcule o IMC = peso / altura² e mostre `abaixo` (< 18.5), `normal` (< 25), `sobrepeso` (< 30) ou `obesidade`.",
  "entrada": "50\n1.80",
  "saida": "abaixo",
  "testes": 4,
  "dica": "altura ** 2 é o quadrado.",
  "solucao": "peso = float(input())\naltura = float(input())\nimc = peso / altura ** 2\nif imc < 18.5:\n    print(\"abaixo\")\nelif imc < 25:\n    print(\"normal\")\nelif imc < 30:\n    print(\"sobrepeso\")\nelse:\n    print(\"obesidade\")",
  "partes": [
   "peso = float(input())\naltura = float(input())\nimc = peso / ",
   "altura ** 2",
   "\nif imc < 18.5:\n    print(\"abaixo\")\nelif imc < ",
   "25",
   ":\n    print(\"normal\")\nelif imc < 30:\n    print(\"sobrepeso\")\nelse:\n    print(\"obesidade\")"
  ]
 },
 {
  "id": "ini26",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Contar de 1 a N",
  "enunciado": "Leia N e mostre os números de 1 a N, um por linha.",
  "entrada": "3",
  "saida": "1\n2\n3",
  "testes": 2,
  "dica": "range(1, n + 1) vai de 1 até n.",
  "solucao": "n = int(input())\nfor i in range(1, n + 1):\n    print(i)",
  "partes": [
   "n = int(input())\nfor i in range(1, ",
   "n + 1",
   "):\n    print(",
   "i",
   ")"
  ]
 },
 {
  "id": "ini27",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Contagem regressiva",
  "enunciado": "Leia N e mostre de N até 1 e depois `fogo!`.",
  "entrada": "3",
  "saida": "3\n2\n1\nfogo!",
  "testes": 2,
  "dica": "range(n, 0, -1) conta para trás.",
  "solucao": "n = int(input())\nfor i in range(n, 0, -1):\n    print(i)\nprint(\"fogo!\")",
  "partes": [
   "n = int(input())\nfor i in range(n, ",
   "0",
   ", ",
   "-1",
   "):\n    print(i)\nprint(\"fogo!\")"
  ]
 },
 {
  "id": "ini28",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Soma de 1 até N",
  "enunciado": "Some todos os inteiros de 1 até N.",
  "entrada": "5",
  "saida": "15",
  "testes": 3,
  "dica": "Comece com soma = 0 e acumule dentro do for.",
  "solucao": "n = int(input())\nsoma = 0\nfor i in range(1, n + 1):\n    soma += i\nprint(soma)",
  "partes": [
   "n = int(input())\nsoma = ",
   "0",
   "\nfor i in range(1, n + 1):\n    soma ",
   "+=",
   " i\nprint(soma)"
  ]
 },
 {
  "id": "ini29",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Tabuada",
  "enunciado": "Imprima a tabuada de 1 a 10 do número digitado, no formato `n x i = r`.",
  "entrada": "3",
  "saida": "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30",
  "testes": 1,
  "dica": "Um for de 1 a 10 e um print com f-string.",
  "solucao": "n = int(input())\nfor i in range(1, 11):\n    print(f\"{n} x {i} = {n * i}\")",
  "partes": [
   "n = int(input())\nfor i in range(1, ",
   "11",
   "):\n    print(f\"{n} x {i} = {",
   "n * i",
   "}\")"
  ]
 },
 {
  "id": "ini30",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Pares até N",
  "enunciado": "Mostre todos os números pares de 0 até N (inclusive), separados por espaço.",
  "entrada": "10",
  "saida": "0 2 4 6 8 10",
  "testes": 2,
  "dica": "range com passo 2; junte com ' '.join ou use print(..., end=' ').",
  "solucao": "n = int(input())\npares = [str(i) for i in range(0, n + 1, 2)]\nprint(\" \".join(pares))",
  "partes": [
   "n = int(input())\npares = [str(i) for i in range(0, n + 1, ",
   "2",
   ")]\nprint(",
   "\" \".join(pares)",
   ")"
  ]
 },
 {
  "id": "ini31",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Fatorial",
  "enunciado": "Leia N (N ≥ 0) e mostre N! (0! = 1).",
  "entrada": "5",
  "saida": "120",
  "testes": 3,
  "dica": "Comece com resultado = 1 e multiplique de 2 até n.",
  "solucao": "n = int(input())\nfat = 1\nfor i in range(2, n + 1):\n    fat *= i\nprint(fat)",
  "partes": [
   "n = int(input())\nfat = ",
   "1",
   "\nfor i in range(2, n + 1):\n    fat ",
   "*=",
   " i\nprint(fat)"
  ]
 },
 {
  "id": "ini32",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Potência sem **",
  "enunciado": "Leia a base e o expoente (inteiro ≥ 0) e calcule a potência multiplicando num laço.",
  "entrada": "2\n10",
  "saida": "1024",
  "testes": 3,
  "dica": "Repita a multiplicação expoente vezes.",
  "solucao": "b = int(input())\ne = int(input())\nr = 1\nfor _ in range(e):\n    r = r * b\nprint(r)",
  "partes": [
   "b = int(input())\ne = int(input())\nr = 1\nfor _ in range(",
   "e",
   "):\n    r = r * ",
   "b",
   "\nprint(r)"
  ]
 },
 {
  "id": "ini33",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Soma até digitar zero",
  "enunciado": "Leia números (um por linha) até aparecer 0 e mostre a soma dos que vieram antes.",
  "entrada": "5\n3\n2\n0",
  "saida": "10",
  "testes": 2,
  "dica": "Um while True com break quando o número for 0.",
  "solucao": "soma = 0\nwhile True:\n    n = int(input())\n    if n == 0:\n        break\n    soma += n\nprint(soma)",
  "partes": [
   "soma = 0\nwhile ",
   "True",
   ":\n    n = int(input())\n    if n == 0:\n        ",
   "break",
   "\n    soma += n\nprint(soma)"
  ]
 },
 {
  "id": "ini34",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Média de N notas",
  "enunciado": "Leia N e depois N notas; mostre a média com 2 casas.",
  "entrada": "3\n7\n8\n9",
  "saida": "8.00",
  "testes": 2,
  "dica": "Acumule as notas e divida pela quantidade no final.",
  "solucao": "n = int(input())\ntotal = 0\nfor _ in range(n):\n    total += float(input())\nprint(f\"{total / n:.2f}\")",
  "partes": [
   "n = int(input())\ntotal = 0\nfor _ in range(n):\n    total += ",
   "float(input())",
   "\nprint(f\"{",
   "total / n",
   ":.2f}\")"
  ]
 },
 {
  "id": "ini35",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Maior e menor da sequência",
  "enunciado": "Leia N e depois N inteiros; mostre o maior e o menor, um por linha (sem max/min).",
  "entrada": "5\n3\n9\n-2\n7\n0",
  "saida": "9\n-2",
  "testes": 2,
  "dica": "Comece maior e menor com o primeiro número lido.",
  "solucao": "n = int(input())\nprimeiro = int(input())\nmaior = menor = primeiro\nfor _ in range(n - 1):\n    x = int(input())\n    if x > maior:\n        maior = x\n    if x < menor:\n        menor = x\nprint(maior)\nprint(menor)",
  "partes": [
   "n = int(input())\nprimeiro = int(input())\nmaior = menor = primeiro\nfor _ in range(n - 1):\n    x = int(input())\n    if x > maior:\n        maior = ",
   "x",
   "\n    if ",
   "x < menor",
   ":\n        menor = x\nprint(maior)\nprint(menor)"
  ]
 },
 {
  "id": "ini36",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Contar positivos",
  "enunciado": "Leia N e N inteiros; mostre quantos são positivos, quantos negativos e quantos zeros (uma linha cada).",
  "entrada": "6\n1\n-2\n0\n5\n-1\n0",
  "saida": "2\n2\n2",
  "testes": 1,
  "dica": "Três contadores começando em 0.",
  "solucao": "n = int(input())\npos = neg = zero = 0\nfor _ in range(n):\n    x = int(input())\n    if x > 0:\n        pos += 1\n    elif x < 0:\n        neg += 1\n    else:\n        zero += 1\nprint(pos)\nprint(neg)\nprint(zero)",
  "partes": [
   "n = int(input())\npos = neg = zero = 0\nfor _ in range(n):\n    x = int(input())\n    if x > 0:\n        pos += 1\n    elif ",
   "x < 0",
   ":\n        neg += 1\n    else:\n        ",
   "zero += 1",
   "\nprint(pos)\nprint(neg)\nprint(zero)"
  ]
 },
 {
  "id": "ini37",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Somar dígitos",
  "enunciado": "Leia um inteiro positivo e mostre a soma dos seus dígitos (use matemática, não texto).",
  "entrada": "1234",
  "saida": "10",
  "testes": 3,
  "dica": "Enquanto n > 0: some n % 10 e faça n //= 10.",
  "solucao": "n = int(input())\nsoma = 0\nwhile n > 0:\n    soma += n % 10\n    n //= 10\nprint(soma)",
  "partes": [
   "n = int(input())\nsoma = 0\nwhile n > 0:\n    soma += n ",
   "% 10",
   "\n    n ",
   "//=",
   " 10\nprint(soma)"
  ]
 },
 {
  "id": "ini38",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Inverter número",
  "enunciado": "Leia um inteiro positivo e mostre-o invertido (1230 vira 321).",
  "entrada": "1234",
  "saida": "4321",
  "testes": 3,
  "dica": "inv = inv * 10 + último dígito.",
  "solucao": "n = int(input())\ninv = 0\nwhile n > 0:\n    inv = inv * 10 + n % 10\n    n //= 10\nprint(inv)",
  "partes": [
   "n = int(input())\ninv = 0\nwhile n > 0:\n    inv = inv * 10 + ",
   "n % 10",
   "\n    n //= 10\nprint(",
   "inv",
   ")"
  ]
 },
 {
  "id": "ini39",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Quantidade de dígitos",
  "enunciado": "Leia um inteiro positivo e mostre quantos dígitos ele tem (sem converter para texto).",
  "entrada": "12345",
  "saida": "5",
  "testes": 3,
  "dica": "Conte quantas vezes dá para dividir por 10 até chegar a 0.",
  "solucao": "n = int(input())\nconta = 0\nwhile n > 0:\n    n //= 10\n    conta += 1\nprint(conta)",
  "partes": [
   "n = int(input())\nconta = 0\nwhile n ",
   "> 0",
   ":\n    n //= 10\n    conta ",
   "+= 1",
   "\nprint(conta)"
  ]
 },
 {
  "id": "ini40",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Número primo",
  "enunciado": "Leia N e diga `primo` ou `nao primo`.",
  "entrada": "7",
  "saida": "primo",
  "testes": 5,
  "dica": "Teste divisores de 2 até a raiz de N; se achar um, não é primo. N < 2 não é primo.",
  "solucao": "n = int(input())\nprimo = n >= 2\nd = 2\nwhile d * d <= n:\n    if n % d == 0:\n        primo = False\n        break\n    d += 1\nprint(\"primo\" if primo else \"nao primo\")",
  "partes": [
   "n = int(input())\nprimo = n >= 2\nd = 2\nwhile d * d ",
   "<=",
   " n:\n    if n % d == 0:\n        primo = ",
   "False",
   "\n        break\n    d += 1\nprint(\"primo\" if primo else \"nao primo\")"
  ]
 },
 {
  "id": "ini41",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Divisores",
  "enunciado": "Leia N e mostre todos os seus divisores positivos separados por espaço.",
  "entrada": "12",
  "saida": "1 2 3 4 6 12",
  "testes": 3,
  "dica": "Percorra de 1 até N e teste n % d == 0.",
  "solucao": "n = int(input())\ndivs = [str(d) for d in range(1, n + 1) if n % d == 0]\nprint(\" \".join(divs))",
  "partes": [
   "n = int(input())\ndivs = [str(d) for d in range(1, n + 1) if n ",
   "% d == 0",
   "]\nprint(\" \".join(",
   "divs",
   "))"
  ]
 },
 {
  "id": "ini42",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Fibonacci",
  "enunciado": "Mostre os N primeiros termos de Fibonacci (0 1 1 2 3 ...), separados por espaço.",
  "entrada": "7",
  "saida": "0 1 1 2 3 5 8",
  "testes": 3,
  "dica": "Guarde dois termos, a e b; a cada passo: a, b = b, a + b.",
  "solucao": "n = int(input())\na, b = 0, 1\ntermos = []\nfor _ in range(n):\n    termos.append(str(a))\n    a, b = b, a + b\nprint(\" \".join(termos))",
  "partes": [
   "n = int(input())\na, b = 0, 1\ntermos = []\nfor _ in range(n):\n    termos.append(str(",
   "a",
   "))\n    a, b = ",
   "b, a + b",
   "\nprint(\" \".join(termos))"
  ]
 },
 {
  "id": "ini43",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Senha com tentativas",
  "enunciado": "A senha certa é `1234`. Leia tentativas até acertar ou errar 3 vezes. Mostre `acesso liberado` ou `bloqueado`.",
  "entrada": "1111\n1234",
  "saida": "acesso liberado",
  "testes": 3,
  "dica": "Um for de 3 voltas com break quando acertar; o else do for roda se não houve break.",
  "solucao": "for _ in range(3):\n    if input() == \"1234\":\n        print(\"acesso liberado\")\n        break\nelse:\n    print(\"bloqueado\")",
  "partes": [
   "for _ in range(",
   "3",
   "):\n    if input() == \"1234\":\n        print(\"acesso liberado\")\n        ",
   "break",
   "\n",
   "else",
   ":\n    print(\"bloqueado\")"
  ]
 },
 {
  "id": "ini44",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Quadrado de asteriscos",
  "enunciado": "Leia N e desenhe um quadrado N × N de `*`.",
  "entrada": "3",
  "saida": "***\n***\n***",
  "testes": 2,
  "dica": "Multiplicar texto repete: \"*\" * n.",
  "solucao": "n = int(input())\nfor _ in range(n):\n    print(\"*\" * n)",
  "partes": [
   "n = int(input())\nfor _ in range(",
   "n",
   "):\n    print(",
   "\"*\" * n",
   ")"
  ]
 },
 {
  "id": "ini45",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Triângulo de asteriscos",
  "enunciado": "Leia N e desenhe um triângulo retângulo com 1, 2, ..., N asteriscos.",
  "entrada": "4",
  "saida": "*\n**\n***\n****",
  "testes": 2,
  "dica": "Na linha i, imprima i asteriscos.",
  "solucao": "n = int(input())\nfor i in range(1, n + 1):\n    print(\"*\" * i)",
  "partes": [
   "n = int(input())\nfor i in range(1, ",
   "n + 1",
   "):\n    print(\"*\" * ",
   "i",
   ")"
  ]
 },
 {
  "id": "ini46",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Pirâmide centralizada",
  "enunciado": "Leia N e desenhe uma pirâmide de altura N, com espaços à esquerda (linha i tem 2i-1 asteriscos).",
  "entrada": "3",
  "saida": "  *\n ***\n*****",
  "testes": 2,
  "dica": "Espaços: n - i; asteriscos: 2 * i - 1.",
  "solucao": "n = int(input())\nfor i in range(1, n + 1):\n    print(\" \" * (n - i) + \"*\" * (2 * i - 1))",
  "partes": [
   "n = int(input())\nfor i in range(1, n + 1):\n    print(\" \" * ",
   "(n - i)",
   " + \"*\" * ",
   "(2 * i - 1)",
   ")"
  ]
 },
 {
  "id": "ini47",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Juros compostos",
  "enunciado": "Leia o capital, a taxa mensal em % e o número de meses; mostre o montante mês a mês com 2 casas (`mes 1: 1010.00`).",
  "entrada": "1000\n1\n3",
  "saida": "mes 1: 1010.00\nmes 2: 1020.10\nmes 3: 1030.30",
  "testes": 1,
  "dica": "A cada mês: capital = capital * (1 + taxa / 100).",
  "solucao": "capital = float(input())\ntaxa = float(input())\nmeses = int(input())\nfor m in range(1, meses + 1):\n    capital = capital * (1 + taxa / 100)\n    print(f\"mes {m}: {capital:.2f}\")",
  "partes": [
   "capital = float(input())\ntaxa = float(input())\nmeses = int(input())\nfor m in range(1, meses + 1):\n    capital = capital * ",
   "(1 + taxa / 100)",
   "\n    print(f\"mes {m}: {capital:",
   ".2f",
   "}\")"
  ]
 },
 {
  "id": "ini48",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Tamanho do texto",
  "enunciado": "Leia uma frase e mostre quantos caracteres ela tem.",
  "entrada": "python",
  "saida": "6",
  "testes": 2,
  "dica": "Use len().",
  "solucao": "frase = input()\nprint(len(frase))",
  "partes": [
   "frase = input()\nprint(",
   "len(frase)",
   ")"
  ]
 },
 {
  "id": "ini49",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Maiúsculas e minúsculas",
  "enunciado": "Leia uma frase e mostre-a em maiúsculas e depois em minúsculas.",
  "entrada": "Lógica Boa",
  "saida": "LÓGICA BOA\nlógica boa",
  "testes": 1,
  "dica": ".upper() e .lower().",
  "solucao": "f = input()\nprint(f.upper())\nprint(f.lower())",
  "partes": [
   "f = input()\nprint(f.",
   "upper()",
   ")\nprint(f.",
   "lower()",
   ")"
  ]
 },
 {
  "id": "ini50",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Inverter texto",
  "enunciado": "Leia uma palavra e mostre-a de trás para frente.",
  "entrada": "python",
  "saida": "nohtyp",
  "testes": 2,
  "dica": "O fatiamento [::-1] inverte.",
  "solucao": "p = input()\nprint(p[::-1])",
  "partes": [
   "p = input()\nprint(p",
   "[::-1]",
   ")"
  ]
 },
 {
  "id": "ini51",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Contar vogais",
  "enunciado": "Conte quantas vogais existem no texto (sem acento, maiúsculas contam).",
  "entrada": "programacao",
  "saida": "5",
  "testes": 3,
  "dica": "Percorra as letras e teste se estão em \"aeiou\".",
  "solucao": "texto = input().lower()\ntotal = 0\nfor letra in texto:\n    if letra in \"aeiou\":\n        total += 1\nprint(total)",
  "partes": [
   "texto = input().",
   "lower()",
   "\ntotal = 0\nfor letra in texto:\n    if letra ",
   "in",
   " \"aeiou\":\n        total += 1\nprint(total)"
  ]
 },
 {
  "id": "ini52",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Palíndromo",
  "enunciado": "Diga `sim` se a palavra for um palíndromo (ignore maiúsculas), senão `nao`.",
  "entrada": "Arara",
  "saida": "sim",
  "testes": 3,
  "dica": "Compare a palavra (em minúsculas) com ela invertida.",
  "solucao": "p = input().lower()\nif p == p[::-1]:\n    print(\"sim\")\nelse:\n    print(\"nao\")",
  "partes": [
   "p = input().lower()\nif p == ",
   "p[::-1]",
   ":\n    print(\"sim\")\nelse:\n    print(\"nao\")"
  ]
 },
 {
  "id": "ini53",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Contar palavras",
  "enunciado": "Leia uma frase e mostre quantas palavras ela tem.",
  "entrada": "eu gosto de python",
  "saida": "4",
  "testes": 3,
  "dica": ".split() sem argumentos separa por qualquer espaço.",
  "solucao": "frase = input()\nprint(len(frase.split()))",
  "partes": [
   "frase = input()\nprint(len(frase.",
   "split()",
   "))"
  ]
 },
 {
  "id": "ini54",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Primeira letra de cada palavra",
  "enunciado": "Leia um nome completo e mostre as iniciais em maiúsculas, sem espaços.",
  "entrada": "ana maria souza",
  "saida": "AMS",
  "testes": 2,
  "dica": "Percorra frase.split() e pegue palavra[0].",
  "solucao": "nome = input()\niniciais = \"\"\nfor p in nome.split():\n    iniciais += p[0].upper()\nprint(iniciais)",
  "partes": [
   "nome = input()\niniciais = \"\"\nfor p in nome.split():\n    iniciais += ",
   "p[0].upper()",
   "\nprint(",
   "iniciais",
   ")"
  ]
 },
 {
  "id": "ini55",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Trocar espaços",
  "enunciado": "Leia uma frase e troque os espaços por `_`.",
  "entrada": "ola mundo bom",
  "saida": "ola_mundo_bom",
  "testes": 2,
  "dica": ".replace(antigo, novo).",
  "solucao": "f = input()\nprint(f.replace(\" \", \"_\"))",
  "partes": [
   "f = input()\nprint(f.",
   "replace(\" \", \"_\")",
   ")"
  ]
 },
 {
  "id": "ini56",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Contar uma letra",
  "enunciado": "Leia uma frase e uma letra; mostre quantas vezes a letra aparece.",
  "entrada": "banana\na",
  "saida": "3",
  "testes": 2,
  "dica": ".count(letra) faz isso direto.",
  "solucao": "frase = input()\nletra = input()\nprint(frase.count(letra))",
  "partes": [
   "frase = input()\nletra = input()\nprint(frase.",
   "count(letra)",
   ")"
  ]
 },
 {
  "id": "ini57",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Nome do meio",
  "enunciado": "Leia um nome completo e mostre o primeiro e o último nome, separados por espaço.",
  "entrada": "Ana Maria Souza Lima",
  "saida": "Ana Lima",
  "testes": 2,
  "dica": "Depois do split, o primeiro é [0] e o último é [-1].",
  "solucao": "partes = input().split()\nprint(partes[0], partes[-1])",
  "partes": [
   "partes = input().split()\nprint(partes",
   "[0]",
   ", partes",
   "[-1]",
   ")"
  ]
 },
 {
  "id": "ini58",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Letra por linha",
  "enunciado": "Leia uma palavra e mostre cada letra numa linha, com a posição (`0: p`).",
  "entrada": "ola",
  "saida": "0: o\n1: l\n2: a",
  "testes": 1,
  "dica": "enumerate(palavra) dá a posição e a letra.",
  "solucao": "p = input()\nfor i, letra in enumerate(p):\n    print(f\"{i}: {letra}\")",
  "partes": [
   "p = input()\nfor i, letra in ",
   "enumerate(p)",
   ":\n    print(f\"{",
   "i",
   "}: {letra}\")"
  ]
 },
 {
  "id": "ini59",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Só os dígitos",
  "enunciado": "Leia um texto e mostre apenas os dígitos que aparecem nele (ex.: telefone formatado).",
  "entrada": "(41) 99876-5432",
  "saida": "41998765432",
  "testes": 2,
  "dica": "c.isdigit() diz se o caractere é dígito.",
  "solucao": "t = input()\nnumeros = \"\".join(c for c in t if c.isdigit())\nprint(numeros)",
  "partes": [
   "t = input()\nnumeros = \"\".join(c for c in t if c.",
   "isdigit()",
   ")\nprint(",
   "numeros",
   ")"
  ]
 },
 {
  "id": "ini60",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Validar senha simples",
  "enunciado": "Uma senha é `forte` se tiver 8 ou mais caracteres, pelo menos um dígito e pelo menos uma letra maiúscula; senão é `fraca`.",
  "entrada": "Python123",
  "saida": "forte",
  "testes": 4,
  "dica": "any(c.isdigit() for c in s) testa se existe algum dígito.",
  "solucao": "s = input()\ntem_digito = any(c.isdigit() for c in s)\ntem_maiuscula = any(c.isupper() for c in s)\nif len(s) >= 8 and tem_digito and tem_maiuscula:\n    print(\"forte\")\nelse:\n    print(\"fraca\")",
  "partes": [
   "s = input()\ntem_digito = ",
   "any(c.isdigit() for c in s)",
   "\ntem_maiuscula = any(c.",
   "isupper()",
   " for c in s)\nif len(s) >= 8 and tem_digito and tem_maiuscula:\n    print(\"forte\")\nelse:\n    print(\"fraca\")"
  ]
 },
 {
  "id": "ini61",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Centralizar título",
  "enunciado": "Leia uma palavra e mostre-a entre linhas de `=` do mesmo tamanho.",
  "entrada": "logica",
  "saida": "======\nlogica\n======",
  "testes": 1,
  "dica": "\"=\" * len(palavra).",
  "solucao": "p = input()\nlinha = \"=\" * len(p)\nprint(linha)\nprint(p)\nprint(linha)",
  "partes": [
   "p = input()\nlinha = ",
   "\"=\" * len(p)",
   "\nprint(linha)\nprint(p)\nprint(",
   "linha",
   ")"
  ]
 },
 {
  "id": "ini62",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Mascarar cartão",
  "enunciado": "Leia um número de cartão com 16 dígitos e mostre só os 4 últimos, com `*` no resto.",
  "entrada": "1234567812345678",
  "saida": "************5678",
  "testes": 1,
  "dica": "\"*\" * 12 + cartao[-4:].",
  "solucao": "c = input()\nprint(\"*\" * (len(c) - 4) + c[-4:])",
  "partes": [
   "c = input()\nprint(\"*\" * ",
   "(len(c) - 4)",
   " + c",
   "[-4:]",
   ")"
  ]
 },
 {
  "id": "int01",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Ler uma lista",
  "enunciado": "Leia uma linha com inteiros separados por espaço e mostre a soma e a quantidade, uma por linha.",
  "entrada": "3 5 2 10",
  "saida": "20\n4",
  "testes": 2,
  "dica": "list(map(int, input().split())) transforma a linha numa lista de inteiros.",
  "solucao": "nums = list(map(int, input().split()))\nprint(sum(nums))\nprint(len(nums))",
  "partes": [
   "nums = list(",
   "map(int, input().split())",
   ")\nprint(",
   "sum(nums)",
   ")\nprint(len(nums))"
  ]
 },
 {
  "id": "int02",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Média acima",
  "enunciado": "Leia uma lista de inteiros e mostre, separados por espaço, os que estão acima da média.",
  "entrada": "1 2 3 4 5",
  "saida": "4 5",
  "testes": 2,
  "dica": "Calcule a média primeiro; depois filtre com uma compreensão de lista.",
  "solucao": "nums = list(map(int, input().split()))\nmedia = sum(nums) / len(nums)\nacima = [str(x) for x in nums if x > media]\nprint(\" \".join(acima))",
  "partes": [
   "nums = list(map(int, input().split()))\nmedia = sum(nums) / ",
   "len(nums)",
   "\nacima = [str(x) for x in nums if ",
   "x > media",
   "]\nprint(\" \".join(acima))"
  ]
 },
 {
  "id": "int03",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Maior e posição",
  "enunciado": "Leia uma lista de inteiros e mostre o maior valor e a posição (índice) da primeira ocorrência, sem usar max ou index.",
  "entrada": "4 9 2 9",
  "saida": "9 1",
  "testes": 2,
  "dica": "Percorra com enumerate guardando o maior e o índice.",
  "solucao": "nums = list(map(int, input().split()))\nmaior, pos = nums[0], 0\nfor i, x in enumerate(nums):\n    if x > maior:\n        maior, pos = x, i\nprint(maior, pos)",
  "partes": [
   "nums = list(map(int, input().split()))\nmaior, pos = nums[0], 0\nfor i, x in ",
   "enumerate(nums)",
   ":\n    if x > maior:\n        maior, pos = ",
   "x, i",
   "\nprint(maior, pos)"
  ]
 },
 {
  "id": "int04",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Inverter lista à mão",
  "enunciado": "Leia uma lista e mostre-a invertida, trocando os elementos das pontas (sem [::-1] nem reverse).",
  "entrada": "1 2 3 4 5",
  "saida": "5 4 3 2 1",
  "testes": 2,
  "dica": "Dois índices, i no começo e j no fim, que se aproximam trocando os valores.",
  "solucao": "v = input().split()\ni, j = 0, len(v) - 1\nwhile i < j:\n    v[i], v[j] = v[j], v[i]\n    i += 1\n    j -= 1\nprint(\" \".join(v))",
  "partes": [
   "v = input().split()\ni, j = 0, len(v) - 1\nwhile i < j:\n    v[i], v[j] = ",
   "v[j], v[i]",
   "\n    i += 1\n    j ",
   "-= 1",
   "\nprint(\" \".join(v))"
  ]
 },
 {
  "id": "int05",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Remover duplicados mantendo a ordem",
  "enunciado": "Leia uma lista e mostre-a sem repetições, mantendo a ordem da primeira aparição.",
  "entrada": "3 1 3 2 1 4",
  "saida": "3 1 2 4",
  "testes": 2,
  "dica": "Use um conjunto para lembrar o que já viu.",
  "solucao": "vistos = set()\nsaida = []\nfor x in input().split():\n    if x not in vistos:\n        vistos.add(x)\n        saida.append(x)\nprint(\" \".join(saida))",
  "partes": [
   "vistos = set()\nsaida = []\nfor x in input().split():\n    if x ",
   "not in",
   " vistos:\n        vistos.",
   "add(x)",
   "\n        saida.append(x)\nprint(\" \".join(saida))"
  ]
 },
 {
  "id": "int06",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Segundo maior",
  "enunciado": "Leia uma lista de inteiros (com pelo menos dois valores diferentes) e mostre o segundo maior valor distinto.",
  "entrada": "4 9 2 9 7",
  "saida": "7",
  "testes": 2,
  "dica": "sorted(set(nums)) ordena os valores sem repetição; pegue o penúltimo.",
  "solucao": "nums = list(map(int, input().split()))\nunicos = sorted(set(nums))\nprint(unicos[-2])",
  "partes": [
   "nums = list(map(int, input().split()))\nunicos = ",
   "sorted(set(nums))",
   "\nprint(unicos",
   "[-2]",
   ")"
  ]
 },
 {
  "id": "int07",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Rotacionar lista",
  "enunciado": "Leia uma lista e um número K; rotacione a lista K posições para a direita.",
  "entrada": "1 2 3 4 5\n2",
  "saida": "4 5 1 2 3",
  "testes": 2,
  "dica": "Use k % len(v) e fatiamento: v[-k:] + v[:-k].",
  "solucao": "v = input().split()\nk = int(input()) % len(v)\nv = v[-k:] + v[:-k] if k else v\nprint(\" \".join(v))",
  "partes": [
   "v = input().split()\nk = int(input()) ",
   "% len(v)",
   "\nv = v[",
   "-k:",
   "] + v[:-k] if k else v\nprint(\" \".join(v))"
  ]
 },
 {
  "id": "int08",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Pares e ímpares separados",
  "enunciado": "Leia uma lista de inteiros e mostre primeiro os pares e depois os ímpares, mantendo a ordem de cada grupo.",
  "entrada": "1 2 3 4 5 6",
  "saida": "2 4 6 1 3 5",
  "testes": 2,
  "dica": "Duas compreensões de lista e some as duas listas.",
  "solucao": "nums = input().split()\npares = [x for x in nums if int(x) % 2 == 0]\nimpares = [x for x in nums if int(x) % 2 == 1]\nprint(\" \".join(pares + impares))",
  "partes": [
   "nums = input().split()\npares = [x for x in nums if int(x) % 2 == 0]\nimpares = [x for x in nums if ",
   "int(x) % 2 == 1",
   "]\nprint(\" \".join(",
   "pares + impares",
   "))"
  ]
 },
 {
  "id": "int09",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Soma acumulada",
  "enunciado": "Leia uma lista de inteiros e mostre a soma acumulada (cada posição soma tudo até ela).",
  "entrada": "1 2 3 4",
  "saida": "1 3 6 10",
  "testes": 2,
  "dica": "Uma variável total que cresce a cada passo; guarde o total depois de somar.",
  "solucao": "total = 0\nsaida = []\nfor x in map(int, input().split()):\n    total += x\n    saida.append(str(total))\nprint(\" \".join(saida))",
  "partes": [
   "total = 0\nsaida = []\nfor x in map(int, input().split()):\n    total ",
   "+= x",
   "\n    saida.append(",
   "str(total)",
   ")\nprint(\" \".join(saida))"
  ]
 },
 {
  "id": "int10",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Busca linear",
  "enunciado": "Leia uma lista e um valor; mostre a posição da primeira ocorrência ou -1 se não existir.",
  "entrada": "5 8 2 8\n8",
  "saida": "1",
  "testes": 2,
  "dica": "Percorra os índices e pare no primeiro igual.",
  "solucao": "v = input().split()\nalvo = input()\npos = -1\nfor i in range(len(v)):\n    if v[i] == alvo:\n        pos = i\n        break\nprint(pos)",
  "partes": [
   "v = input().split()\nalvo = input()\npos = ",
   "-1",
   "\nfor i in range(len(v)):\n    if v[i] == alvo:\n        pos = i\n        ",
   "break",
   "\nprint(pos)"
  ]
 },
 {
  "id": "int11",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Juntar listas ordenadas",
  "enunciado": "Leia duas listas já ordenadas (uma por linha) e junte-as numa só, ordenada, sem usar sort.",
  "entrada": "1 4 7\n2 3 9 10",
  "saida": "1 2 3 4 7 9 10",
  "testes": 2,
  "dica": "Dois ponteiros: compare a[i] com b[j] e avance o menor.",
  "solucao": "a = list(map(int, input().split()))\nb = list(map(int, input().split()))\ni = j = 0\nr = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        r.append(a[i]); i += 1\n    else:\n        r.append(b[j]); j += 1\nr += a[i:] + b[j:]\nprint(\" \".join(map(str, r)))",
  "partes": [
   "a = list(map(int, input().split()))\nb = list(map(int, input().split()))\ni = j = 0\nr = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        r.append(a[i]); i += 1\n    else:\n        r.append(b[j]); ",
   "j += 1",
   "\nr += a[i:] + ",
   "b[j:]",
   "\nprint(\" \".join(map(str, r)))"
  ]
 },
 {
  "id": "int12",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Bubble sort",
  "enunciado": "Ordene uma lista de inteiros com o bubble sort (sem sort) e mostre o resultado.",
  "entrada": "5 1 4 2 8",
  "saida": "1 2 4 5 8",
  "testes": 2,
  "dica": "Repita: percorra a lista trocando vizinhos fora de ordem.",
  "solucao": "v = list(map(int, input().split()))\nn = len(v)\nfor i in range(n):\n    for j in range(n - 1 - i):\n        if v[j] > v[j + 1]:\n            v[j], v[j + 1] = v[j + 1], v[j]\nprint(\" \".join(map(str, v)))",
  "partes": [
   "v = list(map(int, input().split()))\nn = len(v)\nfor i in range(n):\n    for j in range(n - 1 - ",
   "i",
   "):\n        if v[j] > v[j + 1]:\n            v[j], v[j + 1] = ",
   "v[j + 1], v[j]",
   "\nprint(\" \".join(map(str, v)))"
  ]
 },
 {
  "id": "int13",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Maior sequência crescente contínua",
  "enunciado": "Leia uma lista de inteiros e mostre o tamanho da maior sequência de valores estritamente crescentes consecutivos.",
  "entrada": "1 2 3 1 2 3 4 0",
  "saida": "4",
  "testes": 3,
  "dica": "Conte a corrida atual; se o próximo for maior, aumente; senão, recomece em 1.",
  "solucao": "v = list(map(int, input().split()))\natual = melhor = 1\nfor i in range(1, len(v)):\n    if v[i] > v[i - 1]:\n        atual += 1\n    else:\n        atual = 1\n    melhor = max(melhor, atual)\nprint(melhor)",
  "partes": [
   "v = list(map(int, input().split()))\natual = melhor = 1\nfor i in range(1, len(v)):\n    if v[i] > v[i - 1]:\n        atual ",
   "+= 1",
   "\n    else:\n        atual = ",
   "1",
   "\n    melhor = max(melhor, atual)\nprint(melhor)"
  ]
 },
 {
  "id": "int14",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Dois números que somam alvo",
  "enunciado": "Leia uma lista e um alvo; mostre os índices i < j do primeiro par cuja soma é o alvo, ou `nenhum`.",
  "entrada": "2 7 11 15\n9",
  "saida": "0 1",
  "testes": 3,
  "dica": "Guarde num dicionário o valor já visto e seu índice; procure alvo - x.",
  "solucao": "v = list(map(int, input().split()))\nalvo = int(input())\nvisto = {}\nfor j, x in enumerate(v):\n    if alvo - x in visto:\n        print(visto[alvo - x], j)\n        break\n    visto[x] = j\nelse:\n    print(\"nenhum\")",
  "partes": [
   "v = list(map(int, input().split()))\nalvo = int(input())\nvisto = {}\nfor j, x in enumerate(v):\n    if ",
   "alvo - x",
   " in visto:\n        print(visto[alvo - x], j)\n        break\n    visto[x] = ",
   "j",
   "\nelse:\n    print(\"nenhum\")"
  ]
 },
 {
  "id": "int15",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Frequência com lista",
  "enunciado": "Leia notas de 0 a 10 (inteiros) e mostre quantas vezes cada nota apareceu, só as que apareceram, no formato `nota: qtd`.",
  "entrada": "7 8 7 10 7 8",
  "saida": "7: 3\n8: 2\n10: 1",
  "testes": 1,
  "dica": "Uma lista de 11 zeros, uma posição por nota.",
  "solucao": "cont = [0] * 11\nfor x in map(int, input().split()):\n    cont[x] += 1\nfor nota in range(11):\n    if cont[nota]:\n        print(f\"{nota}: {cont[nota]}\")",
  "partes": [
   "cont = [0] * ",
   "11",
   "\nfor x in map(int, input().split()):\n    cont[x] ",
   "+= 1",
   "\nfor nota in range(11):\n    if cont[nota]:\n        print(f\"{nota}: {cont[nota]}\")"
  ]
 },
 {
  "id": "int16",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função é_par",
  "enunciado": "Escreva `eh_par(n)` que devolve True ou False e use-a para mostrar quantos pares há na lista lida.",
  "entrada": "1 2 3 4 6",
  "saida": "3",
  "testes": 2,
  "dica": "A função devolve a comparação diretamente: return n % 2 == 0.",
  "solucao": "def eh_par(n):\n    return n % 2 == 0\n\nnums = map(int, input().split())\nprint(sum(1 for x in nums if eh_par(x)))",
  "partes": [
   "def eh_par(n):\n    ",
   "return n % 2 == 0",
   "\n\nnums = map(int, input().split())\nprint(sum(1 for x in nums if ",
   "eh_par(x)",
   "))"
  ]
 },
 {
  "id": "int17",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função área do círculo",
  "enunciado": "Escreva `area(r)` (π r², com math.pi) e mostre a área do raio lido com 2 casas.",
  "entrada": "1",
  "saida": "3.14",
  "testes": 2,
  "dica": "import math e return math.pi * r ** 2.",
  "solucao": "import math\n\ndef area(r):\n    return math.pi * r ** 2\n\nprint(f\"{area(float(input())):.2f}\")",
  "partes": [
   "import math\n\ndef area(r):\n    return ",
   "math.pi * r ** 2",
   "\n\nprint(f\"{",
   "area(float(input()))",
   ":.2f}\")"
  ]
 },
 {
  "id": "int18",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "MDC de Euclides",
  "enunciado": "Escreva `mdc(a, b)` pelo algoritmo de Euclides e mostre o MDC dos dois números lidos.",
  "entrada": "48\n18",
  "saida": "6",
  "testes": 3,
  "dica": "Enquanto b != 0: a, b = b, a % b. A resposta fica em a.",
  "solucao": "def mdc(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\nprint(mdc(int(input()), int(input())))",
  "partes": [
   "def mdc(a, b):\n    while b != 0:\n        a, b = ",
   "b, a % b",
   "\n    return ",
   "a",
   "\n\nprint(mdc(int(input()), int(input())))"
  ]
 },
 {
  "id": "int19",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "MMC",
  "enunciado": "Usando o MDC, escreva `mmc(a, b)` = a × b / mdc e mostre o resultado.",
  "entrada": "4\n6",
  "saida": "12",
  "testes": 2,
  "dica": "Use divisão inteira //.",
  "solucao": "def mdc(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\ndef mmc(a, b):\n    return a * b // mdc(a, b)\n\nprint(mmc(int(input()), int(input())))",
  "partes": [
   "def mdc(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\ndef mmc(a, b):\n    return ",
   "a * b // mdc(a, b)",
   "\n\nprint(mmc(int(input()), int(input())))"
  ]
 },
 {
  "id": "int20",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Primos até N",
  "enunciado": "Escreva `eh_primo(n)` e mostre todos os primos até N, separados por espaço.",
  "entrada": "20",
  "saida": "2 3 5 7 11 13 17 19",
  "testes": 2,
  "dica": "A função testa divisores até a raiz; o laço principal chama a função para cada número.",
  "solucao": "def eh_primo(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\nn = int(input())\nprint(\" \".join(str(x) for x in range(2, n + 1) if eh_primo(x)))",
  "partes": [
   "def eh_primo(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return ",
   "False",
   "\n        d += 1\n    return True\n\nn = int(input())\nprint(\" \".join(str(x) for x in range(2, n + 1) if ",
   "eh_primo(x)",
   "))"
  ]
 },
 {
  "id": "int21",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Parâmetro com valor padrão",
  "enunciado": "Escreva `saudacao(nome, msg=\"Olá\")`. Leia um nome e uma mensagem (a mensagem pode vir vazia) e mostre `<msg>, <nome>!` usando o padrão quando vazia.",
  "entrada": "Ana\nBom dia",
  "saida": "Bom dia, Ana!",
  "testes": 2,
  "dica": "Chame com saudacao(nome) quando a mensagem for vazia.",
  "solucao": "def saudacao(nome, msg=\"Olá\"):\n    return f\"{msg}, {nome}!\"\n\nnome = input()\nmsg = input()\nprint(saudacao(nome, msg) if msg else saudacao(nome))",
  "partes": [
   "def saudacao(nome, msg=",
   "\"Olá\"",
   "):\n    return f\"{msg}, {nome}!\"\n\nnome = input()\nmsg = input()\nprint(saudacao(nome, msg) if msg else ",
   "saudacao(nome)",
   ")"
  ]
 },
 {
  "id": "int22",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função que devolve dois valores",
  "enunciado": "Escreva `min_max(lista)` que devolve o menor e o maior (sem min/max) e mostre-os.",
  "entrada": "4 1 9 3",
  "saida": "1 9",
  "testes": 2,
  "dica": "Uma função pode devolver uma tupla: return menor, maior.",
  "solucao": "def min_max(v):\n    menor = maior = v[0]\n    for x in v:\n        if x < menor:\n            menor = x\n        if x > maior:\n            maior = x\n    return menor, maior\n\nmenor, maior = min_max(list(map(int, input().split())))\nprint(menor, maior)",
  "partes": [
   "def min_max(v):\n    menor = maior = v[0]\n    for x in v:\n        if x < menor:\n            menor = x\n        if x > maior:\n            maior = x\n    return ",
   "menor, maior",
   "\n\nmenor, maior = ",
   "min_max(list(map(int, input().split())))",
   "\nprint(menor, maior)"
  ]
 },
 {
  "id": "int23",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Contador de palavras com função",
  "enunciado": "Escreva `conta_palavras(texto)` que devolve um dicionário palavra → quantidade. Mostre as palavras em ordem alfabética com a contagem.",
  "entrada": "o gato e o rato",
  "saida": "e 1\ngato 1\no 2\nrato 1",
  "testes": 1,
  "dica": "d[p] = d.get(p, 0) + 1.",
  "solucao": "def conta_palavras(texto):\n    d = {}\n    for p in texto.split():\n        d[p] = d.get(p, 0) + 1\n    return d\n\nd = conta_palavras(input())\nfor p in sorted(d):\n    print(p, d[p])",
  "partes": [
   "def conta_palavras(texto):\n    d = {}\n    for p in texto.split():\n        d[p] = ",
   "d.get(p, 0) + 1",
   "\n    return d\n\nd = conta_palavras(input())\nfor p in ",
   "sorted(d)",
   ":\n    print(p, d[p])"
  ]
 },
 {
  "id": "int24",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Validar CPF (dígitos)",
  "enunciado": "Escreva `cpf_valido(cpf)` que confere os dois dígitos verificadores de um CPF com 11 dígitos e mostre `valido` ou `invalido`.",
  "entrada": "52998224725",
  "saida": "valido",
  "testes": 3,
  "dica": "Dígito: soma dos dígitos × pesos (10..2 e depois 11..2); resto = soma * 10 % 11; se 10, vira 0. Todos iguais é inválido.",
  "solucao": "def digito(numeros, peso_inicial):\n    soma = sum(int(d) * p for d, p in zip(numeros, range(peso_inicial, 1, -1)))\n    r = soma * 10 % 11\n    return 0 if r == 10 else r\n\ndef cpf_valido(cpf):\n    if len(set(cpf)) == 1:\n        return False\n    return digito(cpf[:9], 10) == int(cpf[9]) and digito(cpf[:10], 11) == int(cpf[10])\n\nprint(\"valido\" if cpf_valido(input()) else \"invalido\")",
  "partes": [
   "def digito(numeros, peso_inicial):\n    soma = sum(int(d) * p for d, p in zip(numeros, range(peso_inicial, 1, -1)))\n    r = soma * 10 % 11\n    return 0 if r == 10 else ",
   "r",
   "\n\ndef cpf_valido(cpf):\n    if len(set(cpf)) == 1:\n        return ",
   "False",
   "\n    return digito(cpf[:9], 10) == int(cpf[9]) and digito(cpf[:10], ",
   "11",
   ") == int(cpf[10])\n\nprint(\"valido\" if cpf_valido(input()) else \"invalido\")"
  ]
 },
 {
  "id": "int25",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Conversor de base",
  "enunciado": "Escreva `para_binario(n)` sem usar bin() e mostre o binário de N (N ≥ 0).",
  "entrada": "10",
  "saida": "1010",
  "testes": 3,
  "dica": "Repita: guarde n % 2 e faça n //= 2; no fim, inverta os dígitos.",
  "solucao": "def para_binario(n):\n    if n == 0:\n        return \"0\"\n    bits = \"\"\n    while n > 0:\n        bits = str(n % 2) + bits\n        n //= 2\n    return bits\n\nprint(para_binario(int(input())))",
  "partes": [
   "def para_binario(n):\n    if n == 0:\n        return \"0\"\n    bits = \"\"\n    while n > 0:\n        bits = ",
   "str(n % 2)",
   " + bits\n        n ",
   "//= 2",
   "\n    return bits\n\nprint(para_binario(int(input())))"
  ]
 },
 {
  "id": "int26",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Frequência de letras",
  "enunciado": "Leia uma palavra e mostre cada letra com a quantidade, em ordem alfabética (`a 3`).",
  "entrada": "banana",
  "saida": "a 3\nb 1\nn 2",
  "testes": 1,
  "dica": "Um dicionário letra → contador.",
  "solucao": "cont = {}\nfor c in input():\n    cont[c] = cont.get(c, 0) + 1\nfor c in sorted(cont):\n    print(c, cont[c])",
  "partes": [
   "cont = {}\nfor c in input():\n    cont[c] = cont.",
   "get(c, 0)",
   " + 1\nfor c in ",
   "sorted(cont)",
   ":\n    print(c, cont[c])"
  ]
 },
 {
  "id": "int27",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Agenda telefônica",
  "enunciado": "Leia N, depois N linhas `nome telefone`, e por fim um nome para buscar. Mostre o telefone ou `nao encontrado`.",
  "entrada": "2\nana 9999\nrui 8888\nrui",
  "saida": "8888",
  "testes": 2,
  "dica": "Monte o dicionário e use .get(nome, \"nao encontrado\").",
  "solucao": "agenda = {}\nfor _ in range(int(input())):\n    nome, tel = input().split()\n    agenda[nome] = tel\nprint(agenda.get(input(), \"nao encontrado\"))",
  "partes": [
   "agenda = {}\nfor _ in range(int(input())):\n    nome, tel = input().",
   "split()",
   "\n    agenda[nome] = tel\nprint(agenda.",
   "get(input(), \"nao encontrado\")",
   ")"
  ]
 },
 {
  "id": "int28",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Palavra mais frequente",
  "enunciado": "Leia um texto e mostre a palavra mais frequente (em caso de empate, a que aparece primeiro).",
  "entrada": "o rato roeu a roupa do rato",
  "saida": "rato",
  "testes": 2,
  "dica": "Conte com um dicionário (que mantém a ordem de inserção) e use max com key=d.get.",
  "solucao": "d = {}\nfor p in input().split():\n    d[p] = d.get(p, 0) + 1\nprint(max(d, key=d.get))",
  "partes": [
   "d = {}\nfor p in input().split():\n    d[p] = d.get(p, 0) + 1\nprint(",
   "max(d, key=d.get)",
   ")"
  ]
 },
 {
  "id": "int29",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Anagramas",
  "enunciado": "Leia duas palavras e diga `sim` se forem anagramas (mesmas letras), senão `nao`.",
  "entrada": "roma\namor",
  "saida": "sim",
  "testes": 2,
  "dica": "Compare as letras ordenadas: sorted(a) == sorted(b).",
  "solucao": "a = input()\nb = input()\nprint(\"sim\" if sorted(a) == sorted(b) else \"nao\")",
  "partes": [
   "a = input()\nb = input()\nprint(\"sim\" if ",
   "sorted(a) == sorted(b)",
   " else \"nao\")"
  ]
 },
 {
  "id": "int30",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Interseção de listas",
  "enunciado": "Leia duas listas e mostre os valores que aparecem nas duas, em ordem crescente, sem repetição.",
  "entrada": "1 2 3 4\n3 4 5",
  "saida": "3 4",
  "testes": 2,
  "dica": "Conjuntos têm o operador & para interseção.",
  "solucao": "a = set(map(int, input().split()))\nb = set(map(int, input().split()))\nprint(\" \".join(map(str, sorted(a & b))))",
  "partes": [
   "a = set(map(int, input().split()))\nb = set(map(int, input().split()))\nprint(\" \".join(map(str, ",
   "sorted(a & b)",
   ")))"
  ]
 },
 {
  "id": "int31",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Diferença de conjuntos",
  "enunciado": "Leia os alunos matriculados e os presentes (nomes separados por espaço) e mostre os ausentes em ordem alfabética.",
  "entrada": "ana bia caio davi\nbia davi",
  "saida": "ana caio",
  "testes": 1,
  "dica": "matriculados - presentes.",
  "solucao": "matriculados = set(input().split())\npresentes = set(input().split())\nprint(\" \".join(sorted(matriculados - presentes)))",
  "partes": [
   "matriculados = set(input().split())\npresentes = set(input().split())\nprint(\" \".join(sorted(",
   "matriculados - presentes",
   ")))"
  ]
 },
 {
  "id": "int32",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Agrupar por inicial",
  "enunciado": "Leia nomes e agrupe-os pela letra inicial, mostrando `A: Ana Alice` em ordem alfabética das letras (nomes na ordem lida).",
  "entrada": "Ana Bia Alice Caio Beto",
  "saida": "A: Ana Alice\nB: Bia Beto\nC: Caio",
  "testes": 1,
  "dica": "dicionário letra → lista; use setdefault(letra, []).append(nome).",
  "solucao": "grupos = {}\nfor nome in input().split():\n    grupos.setdefault(nome[0], []).append(nome)\nfor letra in sorted(grupos):\n    print(f\"{letra}: {\" \".join(grupos[letra])}\")",
  "partes": [
   "grupos = {}\nfor nome in input().split():\n    grupos.",
   "setdefault(nome[0], [])",
   ".append(nome)\nfor letra in sorted(grupos):\n    print(f\"{letra}: {",
   "\" \".join(grupos[letra])",
   "}\")"
  ]
 },
 {
  "id": "int33",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Notas por aluno",
  "enunciado": "Leia linhas `aluno nota` até a linha `fim` e mostre a média de cada aluno (ordem alfabética, 1 casa).",
  "entrada": "ana 8\nbia 6\nana 10\nfim",
  "saida": "ana 9.0\nbia 6.0",
  "testes": 1,
  "dica": "Dicionário aluno → lista de notas.",
  "solucao": "notas = {}\nwhile True:\n    linha = input()\n    if linha == \"fim\":\n        break\n    aluno, nota = linha.split()\n    notas.setdefault(aluno, []).append(float(nota))\nfor aluno in sorted(notas):\n    print(f\"{aluno} {sum(notas[aluno]) / len(notas[aluno]):.1f}\")",
  "partes": [
   "notas = {}\nwhile True:\n    linha = input()\n    if linha == ",
   "\"fim\"",
   ":\n        break\n    aluno, nota = linha.split()\n    notas.setdefault(aluno, []).append(float(nota))\nfor aluno in sorted(notas):\n    print(f\"{aluno} {",
   "sum(notas[aluno]) / len(notas[aluno])",
   ":.1f}\")"
  ]
 },
 {
  "id": "int34",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Estoque",
  "enunciado": "Comece com o estoque {\"arroz\": 10, \"feijao\": 5}. Leia operações `produto +n` ou `produto -n` até `fim` e mostre o estoque final em ordem alfabética. Retirada maior que o estoque mostra `sem estoque: produto` e é ignorada.",
  "entrada": "arroz -3\nfeijao -9\nmilho +4\nfim",
  "saida": "sem estoque: feijao\narroz 7\nfeijao 5\nmilho 4",
  "testes": 1,
  "dica": "int(\"+4\") e int(\"-3\") funcionam; produto novo começa em 0.",
  "solucao": "estoque = {\"arroz\": 10, \"feijao\": 5}\nwhile (linha := input()) != \"fim\":\n    prod, qtd = linha.split()\n    qtd = int(qtd)\n    atual = estoque.get(prod, 0)\n    if atual + qtd < 0:\n        print(\"sem estoque:\", prod)\n    else:\n        estoque[prod] = atual + qtd\nfor p in sorted(estoque):\n    print(p, estoque[p])",
  "partes": [
   "estoque = {\"arroz\": 10, \"feijao\": 5}\nwhile (linha := input()) != \"fim\":\n    prod, qtd = linha.split()\n    qtd = int(qtd)\n    atual = estoque.get(prod, ",
   "0",
   ")\n    if atual + qtd < 0:\n        print(\"sem estoque:\", prod)\n    else:\n        estoque[prod] = ",
   "atual + qtd",
   "\nfor p in sorted(estoque):\n    print(p, estoque[p])"
  ]
 },
 {
  "id": "int35",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Primeiro caractere que não repete",
  "enunciado": "Leia uma palavra e mostre o primeiro caractere que aparece só uma vez, ou `nenhum`.",
  "entrada": "aabcbd",
  "saida": "c",
  "testes": 3,
  "dica": "Conte tudo primeiro; depois percorra a palavra na ordem.",
  "solucao": "p = input()\ncont = {}\nfor c in p:\n    cont[c] = cont.get(c, 0) + 1\nfor c in p:\n    if cont[c] == 1:\n        print(c)\n        break\nelse:\n    print(\"nenhum\")",
  "partes": [
   "p = input()\ncont = {}\nfor c in p:\n    cont[c] = cont.get(c, 0) + 1\nfor c in p:\n    if cont[c] == ",
   "1",
   ":\n        print(c)\n        break\n",
   "else",
   ":\n    print(\"nenhum\")"
  ]
 },
 {
  "id": "int36",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Cifra de César",
  "enunciado": "Leia um texto em minúsculas e um deslocamento K; troque cada letra pela K posições à frente no alfabeto (outros caracteres ficam iguais).",
  "entrada": "abc xyz\n3",
  "saida": "def abc",
  "testes": 2,
  "dica": "Posição: ord(c) - ord('a'); nova = (posição + k) % 26; volte com chr.",
  "solucao": "texto = input()\nk = int(input())\nr = \"\"\nfor c in texto:\n    if \"a\" <= c <= \"z\":\n        r += chr((ord(c) - ord(\"a\") + k) % 26 + ord(\"a\"))\n    else:\n        r += c\nprint(r)",
  "partes": [
   "texto = input()\nk = int(input())\nr = \"\"\nfor c in texto:\n    if \"a\" <= c <= \"z\":\n        r += chr((ord(c) - ord(\"a\") + k) ",
   "% 26",
   " + ",
   "ord(\"a\")",
   ")\n    else:\n        r += c\nprint(r)"
  ]
 },
 {
  "id": "int37",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Compressão RLE",
  "enunciado": "Comprima um texto trocando repetições seguidas por letra + quantidade (`aaabcc` vira `a3b1c2`).",
  "entrada": "aaabcc",
  "saida": "a3b1c2",
  "testes": 3,
  "dica": "Percorra comparando com o caractere anterior e conte a corrida.",
  "solucao": "s = input()\nr = \"\"\ni = 0\nwhile i < len(s):\n    j = i\n    while j < len(s) and s[j] == s[i]:\n        j += 1\n    r += s[i] + str(j - i)\n    i = j\nprint(r)",
  "partes": [
   "s = input()\nr = \"\"\ni = 0\nwhile i < len(s):\n    j = i\n    while j < len(s) and s[j] == s[i]:\n        j += 1\n    r += s[i] + str(",
   "j - i",
   ")\n    i = ",
   "j",
   "\nprint(r)"
  ]
 },
 {
  "id": "int38",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Título capitalizado",
  "enunciado": "Leia uma frase e deixe a primeira letra de cada palavra maiúscula e o resto minúsculo (sem usar .title()).",
  "entrada": "ola MUNDO bonito",
  "saida": "Ola Mundo Bonito",
  "testes": 1,
  "dica": "p[0].upper() + p[1:].lower() para cada palavra.",
  "solucao": "palavras = input().split()\nprint(\" \".join(p[0].upper() + p[1:].lower() for p in palavras))",
  "partes": [
   "palavras = input().split()\nprint(\" \".join(",
   "p[0].upper() + p[1:].lower()",
   " for p in palavras))"
  ]
 },
 {
  "id": "int39",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Remover vogais",
  "enunciado": "Leia uma frase e mostre-a sem vogais (minúsculas e maiúsculas).",
  "entrada": "Programacao em Python",
  "saida": "Prgrmc m Pythn",
  "testes": 1,
  "dica": "Uma compreensão que só mantém c se c.lower() não estiver em \"aeiou\".",
  "solucao": "f = input()\nprint(\"\".join(c for c in f if c.lower() not in \"aeiou\"))",
  "partes": [
   "f = input()\nprint(\"\".join(c for c in f if ",
   "c.lower() not in \"aeiou\"",
   "))"
  ]
 },
 {
  "id": "int40",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Palíndromo de frase",
  "enunciado": "Diga `sim` se a frase for palíndromo ignorando espaços, pontuação e maiúsculas.",
  "entrada": "Socorram-me, subi no onibus em Marrocos",
  "saida": "sim",
  "testes": 2,
  "dica": "Mantenha só letras e números (c.isalnum()) em minúsculas antes de comparar.",
  "solucao": "f = input()\nlimpa = \"\".join(c.lower() for c in f if c.isalnum())\nprint(\"sim\" if limpa == limpa[::-1] else \"nao\")",
  "partes": [
   "f = input()\nlimpa = \"\".join(c.lower() for c in f if ",
   "c.isalnum()",
   ")\nprint(\"sim\" if limpa == ",
   "limpa[::-1]",
   " else \"nao\")"
  ]
 },
 {
  "id": "int41",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Palavra mais longa",
  "enunciado": "Leia uma frase e mostre a palavra mais longa (a primeira, se empatar).",
  "entrada": "eu gosto de programacao em python",
  "saida": "programacao",
  "testes": 2,
  "dica": "max(palavras, key=len).",
  "solucao": "palavras = input().split()\nprint(max(palavras, key=len))",
  "partes": [
   "palavras = input().split()\nprint(",
   "max(palavras, key=len)",
   ")"
  ]
 },
 {
  "id": "int42",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Formatar moeda",
  "enunciado": "Leia um valor e mostre no formato brasileiro `R$ 1.234,56`.",
  "entrada": "1234.5",
  "saida": "R$ 1.234,50",
  "testes": 3,
  "dica": "Formate com f\"{v:,.2f}\" e depois troque , por X, . por , e X por .",
  "solucao": "v = float(input())\ns = f\"{v:,.2f}\"\ns = s.replace(\",\", \"X\").replace(\".\", \",\").replace(\"X\", \".\")\nprint(\"R$\", s)",
  "partes": [
   "v = float(input())\ns = f\"{v:",
   ",.2f",
   "}\"\ns = s.replace(\",\", \"X\").replace(\".\", ",
   "\",\"",
   ").replace(\"X\", \".\")\nprint(\"R$\", s)"
  ]
 },
 {
  "id": "int43",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Contar letras e dígitos",
  "enunciado": "Leia um texto e mostre quantas letras, quantos dígitos e quantos outros caracteres ele tem (uma linha cada).",
  "entrada": "Rua 7, n 25!",
  "saida": "4\n3\n5",
  "testes": 1,
  "dica": ".isalpha() e .isdigit().",
  "solucao": "t = input()\nletras = sum(1 for c in t if c.isalpha())\ndigitos = sum(1 for c in t if c.isdigit())\nprint(letras)\nprint(digitos)\nprint(len(t) - letras - digitos)",
  "partes": [
   "t = input()\nletras = sum(1 for c in t if c.",
   "isalpha()",
   ")\ndigitos = sum(1 for c in t if c.isdigit())\nprint(letras)\nprint(digitos)\nprint(",
   "len(t) - letras - digitos",
   ")"
  ]
 },
 {
  "id": "int44",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Número por extenso (0 a 99)",
  "enunciado": "Leia um número de 0 a 99 e mostre-o por extenso.",
  "entrada": "0",
  "saida": "zero",
  "testes": 4,
  "dica": "Listas para unidades, 10 a 19 e dezenas; junte com \" e \" quando houver unidade.",
  "solucao": "unid = [\"zero\", \"um\", \"dois\", \"tres\", \"quatro\", \"cinco\", \"seis\", \"sete\", \"oito\", \"nove\"]\nesp = [\"dez\", \"onze\", \"doze\", \"treze\", \"quatorze\", \"quinze\", \"dezesseis\", \"dezessete\", \"dezoito\", \"dezenove\"]\ndez = [\"\", \"\", \"vinte\", \"trinta\", \"quarenta\", \"cinquenta\", \"sessenta\", \"setenta\", \"oitenta\", \"noventa\"]\nn = int(input())\nif n < 10:\n    print(unid[n])\nelif n < 20:\n    print(esp[n - 10])\nelif n % 10 == 0:\n    print(dez[n // 10])\nelse:\n    print(dez[n // 10] + \" e \" + unid[n % 10])",
  "partes": [
   "unid = [\"zero\", \"um\", \"dois\", \"tres\", \"quatro\", \"cinco\", \"seis\", \"sete\", \"oito\", \"nove\"]\nesp = [\"dez\", \"onze\", \"doze\", \"treze\", \"quatorze\", \"quinze\", \"dezesseis\", \"dezessete\", \"dezoito\", \"dezenove\"]\ndez = [\"\", \"\", \"vinte\", \"trinta\", \"quarenta\", \"cinquenta\", \"sessenta\", \"setenta\", \"oitenta\", \"noventa\"]\nn = int(input())\nif n < 10:\n    print(unid[n])\nelif n < 20:\n    print(esp[",
   "n - 10",
   "])\nelif n % 10 == 0:\n    print(dez[n // 10])\nelse:\n    print(dez[n // 10] + \" e \" + ",
   "unid[n % 10]",
   ")"
  ]
 },
 {
  "id": "int45",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Validar e-mail simples",
  "enunciado": "Diga `valido` se o e-mail tiver exatamente um @, texto antes dele e um ponto depois dele (não no fim); senão `invalido`.",
  "entrada": "ana@site.com",
  "saida": "valido",
  "testes": 5,
  "dica": "split(\"@\") deve dar duas partes; teste a segunda com \".\" in e endswith.",
  "solucao": "e = input()\npartes = e.split(\"@\")\nok = len(partes) == 2 and partes[0] != \"\" and \".\" in partes[1] and not partes[1].endswith(\".\")\nprint(\"valido\" if ok else \"invalido\")",
  "partes": [
   "e = input()\npartes = e.split(\"@\")\nok = len(partes) == ",
   "2",
   " and partes[0] != \"\" and \".\" in partes[1] and not partes[1].",
   "endswith(\".\")",
   "\nprint(\"valido\" if ok else \"invalido\")"
  ]
 },
 {
  "id": "int46",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Ler e somar matriz",
  "enunciado": "Leia L e C e depois L linhas com C inteiros. Mostre a soma de todos os elementos.",
  "entrada": "2 3\n1 2 3\n4 5 6",
  "saida": "21",
  "testes": 1,
  "dica": "Uma lista de listas: [list(map(int, input().split())) for _ in range(l)].",
  "solucao": "l, c = map(int, input().split())\nm = [list(map(int, input().split())) for _ in range(l)]\nprint(sum(sum(linha) for linha in m))",
  "partes": [
   "l, c = map(int, input().split())\nm = [list(map(int, input().split())) for _ in range(",
   "l",
   ")]\nprint(sum(",
   "sum(linha) for linha in m",
   "))"
  ]
 },
 {
  "id": "int47",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Soma por linha e coluna",
  "enunciado": "Leia uma matriz L × C e mostre a soma de cada linha (uma linha de saída) e depois a soma de cada coluna.",
  "entrada": "2 3\n1 2 3\n4 5 6",
  "saida": "6 15\n5 7 9",
  "testes": 1,
  "dica": "Colunas: sum(m[i][j] for i in range(l)) para cada j.",
  "solucao": "l, c = map(int, input().split())\nm = [list(map(int, input().split())) for _ in range(l)]\nprint(\" \".join(str(sum(linha)) for linha in m))\nprint(\" \".join(str(sum(m[i][j] for i in range(l))) for j in range(c)))",
  "partes": [
   "l, c = map(int, input().split())\nm = [list(map(int, input().split())) for _ in range(l)]\nprint(\" \".join(str(sum(linha)) for linha in m))\nprint(\" \".join(str(sum(m[i][j] for i in range(l))) for j in range(",
   "c",
   ")))"
  ]
 },
 {
  "id": "int48",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Transposta",
  "enunciado": "Leia uma matriz L × C e mostre a transposta.",
  "entrada": "2 3\n1 2 3\n4 5 6",
  "saida": "1 4\n2 5\n3 6",
  "testes": 1,
  "dica": "O elemento [i][j] vai para [j][i].",
  "solucao": "l, c = map(int, input().split())\nm = [input().split() for _ in range(l)]\nfor j in range(c):\n    print(\" \".join(m[i][j] for i in range(l)))",
  "partes": [
   "l, c = map(int, input().split())\nm = [input().split() for _ in range(l)]\nfor j in range(c):\n    print(\" \".join(m[",
   "i",
   "][",
   "j",
   "] for i in range(l)))"
  ]
 },
 {
  "id": "int49",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Diagonal principal",
  "enunciado": "Leia N e uma matriz N × N; mostre a soma da diagonal principal e da secundária, uma por linha.",
  "entrada": "3\n1 2 3\n4 5 6\n7 8 9",
  "saida": "15\n15",
  "testes": 1,
  "dica": "Principal: m[i][i]; secundária: m[i][n - 1 - i].",
  "solucao": "n = int(input())\nm = [list(map(int, input().split())) for _ in range(n)]\nprint(sum(m[i][i] for i in range(n)))\nprint(sum(m[i][n - 1 - i] for i in range(n)))",
  "partes": [
   "n = int(input())\nm = [list(map(int, input().split())) for _ in range(n)]\nprint(sum(m[i][",
   "i",
   "] for i in range(n)))\nprint(sum(m[i][",
   "n - 1 - i",
   "] for i in range(n)))"
  ]
 },
 {
  "id": "int50",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Matriz identidade",
  "enunciado": "Leia N e mostre a matriz identidade N × N.",
  "entrada": "3",
  "saida": "1 0 0\n0 1 0\n0 0 1",
  "testes": 1,
  "dica": "O valor é 1 quando i == j.",
  "solucao": "n = int(input())\nfor i in range(n):\n    print(\" \".join(\"1\" if i == j else \"0\" for j in range(n)))",
  "partes": [
   "n = int(input())\nfor i in range(n):\n    print(\" \".join(",
   "\"1\" if i == j else \"0\"",
   " for j in range(n)))"
  ]
 },
 {
  "id": "int51",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Multiplicar matrizes",
  "enunciado": "Leia duas matrizes 2 × 2 (duas linhas cada) e mostre o produto.",
  "entrada": "1 2\n3 4\n5 6\n7 8",
  "saida": "19 22\n43 50",
  "testes": 1,
  "dica": "c[i][j] = soma de a[i][k] * b[k][j] para k de 0 a 1.",
  "solucao": "a = [list(map(int, input().split())) for _ in range(2)]\nb = [list(map(int, input().split())) for _ in range(2)]\nfor i in range(2):\n    print(\" \".join(str(sum(a[i][k] * b[k][j] for k in range(2))) for j in range(2)))",
  "partes": [
   "a = [list(map(int, input().split())) for _ in range(2)]\nb = [list(map(int, input().split())) for _ in range(2)]\nfor i in range(2):\n    print(\" \".join(str(sum(a[i][k] * ",
   "b[k][j]",
   " for k in range(2))) for j in range(",
   "2",
   ")))"
  ]
 },
 {
  "id": "int52",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Simétrica?",
  "enunciado": "Leia N e uma matriz N × N e diga `sim` se ela for simétrica (m[i][j] == m[j][i]).",
  "entrada": "3\n1 2 3\n2 5 6\n3 6 9",
  "saida": "sim",
  "testes": 2,
  "dica": "all(...) sobre todos os pares i, j.",
  "solucao": "n = int(input())\nm = [input().split() for _ in range(n)]\nsim = all(m[i][j] == m[j][i] for i in range(n) for j in range(n))\nprint(\"sim\" if sim else \"nao\")",
  "partes": [
   "n = int(input())\nm = [input().split() for _ in range(n)]\nsim = all(m[i][j] == ",
   "m[j][i]",
   " for i in range(n) for j in range(n))\nprint(\"sim\" if sim else \"nao\")"
  ]
 },
 {
  "id": "int53",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Jogo da velha: vencedor",
  "enunciado": "Leia 3 linhas do tabuleiro com `X`, `O` ou `.` e mostre `X`, `O` ou `empate`.",
  "entrada": "XOX\nOXO\nOOX",
  "saida": "X",
  "testes": 3,
  "dica": "Monte as 8 linhas possíveis (3 linhas, 3 colunas, 2 diagonais) e veja se alguma tem 3 iguais.",
  "solucao": "t = [input() for _ in range(3)]\nlinhas = t + [\"\".join(t[i][j] for i in range(3)) for j in range(3)]\nlinhas += [\"\".join(t[i][i] for i in range(3)), \"\".join(t[i][2 - i] for i in range(3))]\nvencedor = \"empate\"\nfor l in linhas:\n    if l in (\"XXX\", \"OOO\"):\n        vencedor = l[0]\nprint(vencedor)",
  "partes": [
   "t = [input() for _ in range(3)]\nlinhas = t + [\"\".join(t[i][j] for i in range(3)) for j in range(",
   "3",
   ")]\nlinhas += [\"\".join(t[i][i] for i in range(3)), \"\".join(t[i][",
   "2 - i",
   "] for i in range(3))]\nvencedor = \"empate\"\nfor l in linhas:\n    if l in (\"XXX\", \"OOO\"):\n        vencedor = ",
   "l[0]",
   "\nprint(vencedor)"
  ]
 },
 {
  "id": "int54",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Vizinhos no campo minado",
  "enunciado": "Leia L e C e o campo com `*` (mina) e `.`; troque cada `.` pelo número de minas vizinhas (8 direções).",
  "entrada": "3 3\n*..\n...\n..*",
  "saida": "*10\n121\n01*",
  "testes": 1,
  "dica": "Para cada célula, percorra di e dj de -1 a 1, conferindo os limites.",
  "solucao": "l, c = map(int, input().split())\ng = [input() for _ in range(l)]\nfor i in range(l):\n    linha = \"\"\n    for j in range(c):\n        if g[i][j] == \"*\":\n            linha += \"*\"\n            continue\n        n = 0\n        for di in (-1, 0, 1):\n            for dj in (-1, 0, 1):\n                a, b = i + di, j + dj\n                if 0 <= a < l and 0 <= b < c and g[a][b] == \"*\":\n                    n += 1\n        linha += str(n)\n    print(linha)",
  "partes": [
   "l, c = map(int, input().split())\ng = [input() for _ in range(l)]\nfor i in range(l):\n    linha = \"\"\n    for j in range(c):\n        if g[i][j] == \"*\":\n            linha += \"*\"\n            continue\n        n = 0\n        for di in (-1, 0, 1):\n            for dj in (-1, 0, 1):\n                a, b = i + di, j + dj\n                if 0 <= a < l and 0 <= b < ",
   "c",
   " and g[a][b] == ",
   "\"*\"",
   ":\n                    n += 1\n        linha += str(n)\n    print(linha)"
  ]
 },
 {
  "id": "int55",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Espiral",
  "enunciado": "Leia N e mostre a matriz N × N preenchida em espiral com 1, 2, 3, ... (sentido horário).",
  "entrada": "3",
  "saida": "1 2 3\n8 9 4\n7 6 5",
  "testes": 2,
  "dica": "Guarde a direção atual; vire à direita quando sair do limite ou achar uma casa preenchida.",
  "solucao": "n = int(input())\nm = [[0] * n for _ in range(n)]\ndirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]\ni = j = d = 0\nfor k in range(1, n * n + 1):\n    m[i][j] = k\n    ni, nj = i + dirs[d][0], j + dirs[d][1]\n    if not (0 <= ni < n and 0 <= nj < n and m[ni][nj] == 0):\n        d = (d + 1) % 4\n        ni, nj = i + dirs[d][0], j + dirs[d][1]\n    i, j = ni, nj\nfor linha in m:\n    print(\" \".join(map(str, linha)))",
  "partes": [
   "n = int(input())\nm = [[0] * n for _ in range(n)]\ndirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]\ni = j = d = 0\nfor k in range(1, n * n + 1):\n    m[i][j] = k\n    ni, nj = i + dirs[d][0], j + dirs[d][1]\n    if not (0 <= ni < n and 0 <= nj < n and m[ni][nj] == 0):\n        d = ",
   "(d + 1) % 4",
   "\n        ni, nj = i + dirs[d][0], j + dirs[d][1]\n    i, j = ",
   "ni, nj",
   "\nfor linha in m:\n    print(\" \".join(map(str, linha)))"
  ]
 },
 {
  "id": "ava01",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Fatorial recursivo",
  "enunciado": "Escreva `fat(n)` recursiva e mostre fat(N).",
  "entrada": "5",
  "saida": "120",
  "testes": 2,
  "dica": "Caso base: n == 0 devolve 1; senão n * fat(n - 1).",
  "solucao": "def fat(n):\n    if n == 0:\n        return 1\n    return n * fat(n - 1)\n\nprint(fat(int(input())))",
  "partes": [
   "def fat(n):\n    if n == ",
   "0",
   ":\n        return 1\n    return n * ",
   "fat(n - 1)",
   "\n\nprint(fat(int(input())))"
  ]
 },
 {
  "id": "ava02",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Soma dos dígitos recursiva",
  "enunciado": "Escreva `soma_dig(n)` recursiva e mostre o resultado.",
  "entrada": "1234",
  "saida": "10",
  "testes": 2,
  "dica": "Base: n < 10. Passo: n % 10 + soma_dig(n // 10).",
  "solucao": "def soma_dig(n):\n    if n < 10:\n        return n\n    return n % 10 + soma_dig(n // 10)\n\nprint(soma_dig(int(input())))",
  "partes": [
   "def soma_dig(n):\n    if n < 10:\n        return ",
   "n",
   "\n    return n % 10 + ",
   "soma_dig(n // 10)",
   "\n\nprint(soma_dig(int(input())))"
  ]
 },
 {
  "id": "ava03",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Potência rápida",
  "enunciado": "Escreva `pot(b, e)` recursiva que usa e // 2 (b^e = (b^(e/2))² quando e é par). Mostre b^e.",
  "entrada": "2\n10",
  "saida": "1024",
  "testes": 3,
  "dica": "Calcule metade = pot(b, e // 2) uma vez só; se e for ímpar, multiplique por b.",
  "solucao": "def pot(b, e):\n    if e == 0:\n        return 1\n    metade = pot(b, e // 2)\n    if e % 2 == 0:\n        return metade * metade\n    return metade * metade * b\n\nprint(pot(int(input()), int(input())))",
  "partes": [
   "def pot(b, e):\n    if e == 0:\n        return 1\n    metade = ",
   "pot(b, e // 2)",
   "\n    if e % 2 == 0:\n        return metade * metade\n    return metade * metade * ",
   "b",
   "\n\nprint(pot(int(input()), int(input())))"
  ]
 },
 {
  "id": "ava04",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Palíndromo recursivo",
  "enunciado": "Escreva `pal(s)` recursiva: vazio ou 1 letra é palíndromo; senão as pontas precisam ser iguais e o miolo também.",
  "entrada": "radar",
  "saida": "sim",
  "testes": 3,
  "dica": "pal(s[1:-1]) é o miolo.",
  "solucao": "def pal(s):\n    if len(s) <= 1:\n        return True\n    return s[0] == s[-1] and pal(s[1:-1])\n\nprint(\"sim\" if pal(input()) else \"nao\")",
  "partes": [
   "def pal(s):\n    if len(s) <= 1:\n        return ",
   "True",
   "\n    return s[0] == s[-1] and ",
   "pal(s[1:-1])",
   "\n\nprint(\"sim\" if pal(input()) else \"nao\")"
  ]
 },
 {
  "id": "ava05",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Torre de Hanói",
  "enunciado": "Mostre os movimentos para levar N discos da torre A para a C usando B, no formato `A -> C`.",
  "entrada": "2",
  "saida": "A -> B\nA -> C\nB -> C",
  "testes": 2,
  "dica": "Mova n-1 para a auxiliar, mova o maior, mova n-1 da auxiliar para o destino.",
  "solucao": "def hanoi(n, origem, destino, aux):\n    if n == 0:\n        return\n    hanoi(n - 1, origem, aux, destino)\n    print(f\"{origem} -> {destino}\")\n    hanoi(n - 1, aux, destino, origem)\n\nhanoi(int(input()), \"A\", \"C\", \"B\")",
  "partes": [
   "def hanoi(n, origem, destino, aux):\n    if n == 0:\n        return\n    hanoi(n - 1, origem, ",
   "aux",
   ", destino)\n    print(f\"{origem} -> {destino}\")\n    hanoi(n - 1, ",
   "aux",
   ", destino, origem)\n\nhanoi(int(input()), \"A\", \"C\", \"B\")"
  ]
 },
 {
  "id": "ava06",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Permutações",
  "enunciado": "Leia uma palavra com letras distintas e mostre todas as permutações em ordem alfabética, uma por linha.",
  "entrada": "abc",
  "saida": "abc\nacb\nbac\nbca\ncab\ncba",
  "testes": 1,
  "dica": "Para cada letra, ela vai na frente das permutações do resto.",
  "solucao": "def perms(s):\n    if len(s) <= 1:\n        return [s]\n    r = []\n    for i, c in enumerate(s):\n        for p in perms(s[:i] + s[i + 1:]):\n            r.append(c + p)\n    return r\n\nfor p in sorted(perms(input())):\n    print(p)",
  "partes": [
   "def perms(s):\n    if len(s) <= 1:\n        return [s]\n    r = []\n    for i, c in enumerate(s):\n        for p in perms(",
   "s[:i] + s[i + 1:]",
   "):\n            r.append(",
   "c + p",
   ")\n    return r\n\nfor p in sorted(perms(input())):\n    print(p)"
  ]
 },
 {
  "id": "ava07",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Subconjuntos que somam alvo",
  "enunciado": "Leia uma lista de inteiros positivos e um alvo; mostre quantos subconjuntos somam exatamente o alvo.",
  "entrada": "1 2 3 4\n5",
  "saida": "2",
  "testes": 3,
  "dica": "Para cada elemento: conte as soluções que o usam e as que não usam.",
  "solucao": "def conta(v, i, alvo):\n    if alvo == 0:\n        return 1\n    if i == len(v) or alvo < 0:\n        return 0\n    return conta(v, i + 1, alvo - v[i]) + conta(v, i + 1, alvo)\n\nv = list(map(int, input().split()))\nprint(conta(v, 0, int(input())))",
  "partes": [
   "def conta(v, i, alvo):\n    if alvo == 0:\n        return 1\n    if i == len(v) or alvo < 0:\n        return ",
   "0",
   "\n    return conta(v, i + 1, alvo - v[i]) + ",
   "conta(v, i + 1, alvo)",
   "\n\nv = list(map(int, input().split()))\nprint(conta(v, 0, int(input())))"
  ]
 },
 {
  "id": "ava08",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Fibonacci com memória",
  "enunciado": "Calcule o N-ésimo Fibonacci (F0 = 0) com recursão e memorização, para N até 200.",
  "entrada": "10",
  "saida": "55",
  "testes": 2,
  "dica": "Guarde os resultados num dicionário antes de devolver (ou use functools.lru_cache).",
  "solucao": "memo = {0: 0, 1: 1}\n\ndef fib(n):\n    if n not in memo:\n        memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\n\nprint(fib(int(input())))",
  "partes": [
   "memo = {0: 0, 1: 1}\n\ndef fib(n):\n    if n not in memo:\n        memo[n] = ",
   "fib(n - 1) + fib(n - 2)",
   "\n    return ",
   "memo[n]",
   "\n\nprint(fib(int(input())))"
  ]
 },
 {
  "id": "ava09",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Achatar lista",
  "enunciado": "Leia uma lista aninhada no formato Python (ex.: [1, [2, [3, 4]], 5]) e mostre os números achatados, separados por espaço.",
  "entrada": "[1, [2, [3, 4]], 5]",
  "saida": "1 2 3 4 5",
  "testes": 2,
  "dica": "ast.literal_eval converte o texto; isinstance(x, list) decide se precisa descer.",
  "solucao": "import ast\n\ndef achatar(v):\n    r = []\n    for x in v:\n        if isinstance(x, list):\n            r += achatar(x)\n        else:\n            r.append(x)\n    return r\n\nprint(\" \".join(map(str, achatar(ast.literal_eval(input())))))",
  "partes": [
   "import ast\n\ndef achatar(v):\n    r = []\n    for x in v:\n        if ",
   "isinstance(x, list)",
   ":\n            r += achatar(x)\n        else:\n            r.append(x)\n    return r\n\nprint(\" \".join(map(str, achatar(",
   "ast.literal_eval(input())",
   "))))"
  ]
 },
 {
  "id": "ava10",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Combinações de parênteses",
  "enunciado": "Leia N e mostre todas as combinações válidas de N pares de parênteses, em ordem alfabética.",
  "entrada": "2",
  "saida": "(())\n()()",
  "testes": 2,
  "dica": "Só abra se ainda houver aberturas; só feche se fechadas < abertas.",
  "solucao": "def gera(s, abertos, fechados, n, r):\n    if len(s) == 2 * n:\n        r.append(s)\n        return\n    if abertos < n:\n        gera(s + \"(\", abertos + 1, fechados, n, r)\n    if fechados < abertos:\n        gera(s + \")\", abertos, fechados + 1, n, r)\n\nr = []\ngera(\"\", 0, 0, int(input()), r)\nprint(\"\\n\".join(sorted(r)))",
  "partes": [
   "def gera(s, abertos, fechados, n, r):\n    if len(s) == 2 * n:\n        r.append(s)\n        return\n    if abertos < n:\n        gera(s + \"(\", ",
   "abertos + 1",
   ", fechados, n, r)\n    if ",
   "fechados < abertos",
   ":\n        gera(s + \")\", abertos, fechados + 1, n, r)\n\nr = []\ngera(\"\", 0, 0, int(input()), r)\nprint(\"\\n\".join(sorted(r)))"
  ]
 },
 {
  "id": "ava11",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Busca binária",
  "enunciado": "Leia uma lista ordenada e um valor; mostre a posição pela busca binária ou -1.",
  "entrada": "1 3 5 7 9 11\n7",
  "saida": "3",
  "testes": 2,
  "dica": "Mantenha lo e hi; compare com o meio e descarte a metade errada.",
  "solucao": "v = list(map(int, input().split()))\nx = int(input())\nlo, hi = 0, len(v) - 1\nres = -1\nwhile lo <= hi:\n    meio = (lo + hi) // 2\n    if v[meio] == x:\n        res = meio\n        break\n    elif v[meio] < x:\n        lo = meio + 1\n    else:\n        hi = meio - 1\nprint(res)",
  "partes": [
   "v = list(map(int, input().split()))\nx = int(input())\nlo, hi = 0, len(v) - 1\nres = -1\nwhile lo <= hi:\n    meio = ",
   "(lo + hi) // 2",
   "\n    if v[meio] == x:\n        res = meio\n        break\n    elif v[meio] < x:\n        lo = ",
   "meio + 1",
   "\n    else:\n        hi = meio - 1\nprint(res)"
  ]
 },
 {
  "id": "ava12",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Insertion sort",
  "enunciado": "Ordene a lista com insertion sort e mostre o resultado.",
  "entrada": "5 2 4 6 1 3",
  "saida": "1 2 3 4 5 6",
  "testes": 1,
  "dica": "Pegue cada elemento e empurre para a esquerda enquanto o anterior for maior.",
  "solucao": "v = list(map(int, input().split()))\nfor i in range(1, len(v)):\n    chave = v[i]\n    j = i - 1\n    while j >= 0 and v[j] > chave:\n        v[j + 1] = v[j]\n        j -= 1\n    v[j + 1] = chave\nprint(\" \".join(map(str, v)))",
  "partes": [
   "v = list(map(int, input().split()))\nfor i in range(1, len(v)):\n    chave = v[i]\n    j = i - 1\n    while j >= 0 and v[j] > ",
   "chave",
   ":\n        v[j + 1] = v[j]\n        j -= 1\n    v[",
   "j + 1",
   "] = chave\nprint(\" \".join(map(str, v)))"
  ]
 },
 {
  "id": "ava13",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Merge sort",
  "enunciado": "Ordene com merge sort (recursivo) e mostre o resultado.",
  "entrada": "38 27 43 3 9 82 10",
  "saida": "3 9 10 27 38 43 82",
  "testes": 1,
  "dica": "Divida ao meio, ordene cada metade e intercale as duas.",
  "solucao": "def merge_sort(v):\n    if len(v) <= 1:\n        return v\n    m = len(v) // 2\n    a, b = merge_sort(v[:m]), merge_sort(v[m:])\n    r, i, j = [], 0, 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            r.append(a[i]); i += 1\n        else:\n            r.append(b[j]); j += 1\n    return r + a[i:] + b[j:]\n\nprint(\" \".join(map(str, merge_sort(list(map(int, input().split()))))))",
  "partes": [
   "def merge_sort(v):\n    if len(v) <= 1:\n        return v\n    m = len(v) // 2\n    a, b = merge_sort(v[:m]), ",
   "merge_sort(v[m:])",
   "\n    r, i, j = [], 0, 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            r.append(a[i]); i += 1\n        else:\n            r.append(b[j]); j += 1\n    return r + a[i:] + ",
   "b[j:]",
   "\n\nprint(\" \".join(map(str, merge_sort(list(map(int, input().split()))))))"
  ]
 },
 {
  "id": "ava14",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Crivo de Eratóstenes",
  "enunciado": "Leia N e mostre quantos primos existem até N usando o crivo.",
  "entrada": "10",
  "saida": "4",
  "testes": 3,
  "dica": "Lista de True; para cada primo p, marque os múltiplos a partir de p*p como False.",
  "solucao": "n = int(input())\neh = [True] * (n + 1)\neh[0:2] = [False, False][: n + 1]\np = 2\nwhile p * p <= n:\n    if eh[p]:\n        for m in range(p * p, n + 1, p):\n            eh[m] = False\n    p += 1\nprint(sum(eh))",
  "partes": [
   "n = int(input())\neh = [True] * (n + 1)\neh[0:2] = [False, False][: n + 1]\np = 2\nwhile p * p <= n:\n    if eh[p]:\n        for m in range(",
   "p * p",
   ", n + 1, ",
   "p",
   "):\n            eh[m] = False\n    p += 1\nprint(sum(eh))"
  ]
 },
 {
  "id": "ava15",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Parênteses balanceados",
  "enunciado": "Diga `sim` se os parênteses, colchetes e chaves estiverem balanceados, senão `nao`.",
  "entrada": "{[()()]}",
  "saida": "sim",
  "testes": 4,
  "dica": "Use uma pilha: empilhe as aberturas; no fechamento, o topo tem de ser o par certo.",
  "solucao": "s = input()\npar = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\npilha = []\nok = True\nfor c in s:\n    if c in \"([{\":\n        pilha.append(c)\n    elif c in par:\n        if not pilha or pilha.pop() != par[c]:\n            ok = False\n            break\nprint(\"sim\" if ok and not pilha else \"nao\")",
  "partes": [
   "s = input()\npar = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\npilha = []\nok = True\nfor c in s:\n    if c in \"([{\":\n        pilha.",
   "append(c)",
   "\n    elif c in par:\n        if not pilha or pilha.pop() != ",
   "par[c]",
   ":\n            ok = False\n            break\nprint(\"sim\" if ok and ",
   "not pilha",
   " else \"nao\")"
  ]
 },
 {
  "id": "ava16",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Expressão em notação polonesa reversa",
  "enunciado": "Calcule uma expressão RPN com inteiros e + - * (ex.: `3 4 + 2 *` = 14).",
  "entrada": "3 4 + 2 *",
  "saida": "14",
  "testes": 2,
  "dica": "Número: empilha. Operador: desempilha b e a, empilha a op b.",
  "solucao": "pilha = []\nfor t in input().split():\n    if t in \"+-*\":\n        b = pilha.pop()\n        a = pilha.pop()\n        pilha.append(a + b if t == \"+\" else a - b if t == \"-\" else a * b)\n    else:\n        pilha.append(int(t))\nprint(pilha[-1])",
  "partes": [
   "pilha = []\nfor t in input().split():\n    if t in \"+-*\":\n        b = pilha.pop()\n        a = ",
   "pilha.pop()",
   "\n        pilha.append(a + b if t == \"+\" else a - b if t == \"-\" else ",
   "a * b",
   ")\n    else:\n        pilha.append(int(t))\nprint(pilha[-1])"
  ]
 },
 {
  "id": "ava17",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Subarray de soma máxima (Kadane)",
  "enunciado": "Leia uma lista de inteiros e mostre a maior soma de um trecho contínuo.",
  "entrada": "-2 1 -3 4 -1 2 1 -5 4",
  "saida": "6",
  "testes": 2,
  "dica": "atual = max(x, atual + x); melhor = max(melhor, atual).",
  "solucao": "v = list(map(int, input().split()))\natual = melhor = v[0]\nfor x in v[1:]:\n    atual = max(x, atual + x)\n    melhor = max(melhor, atual)\nprint(melhor)",
  "partes": [
   "v = list(map(int, input().split()))\natual = melhor = v[0]\nfor x in v[1:]:\n    atual = max(",
   "x",
   ", atual + x)\n    melhor = ",
   "max(melhor, atual)",
   "\nprint(melhor)"
  ]
 },
 {
  "id": "ava18",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Busca em largura num labirinto",
  "enunciado": "Leia L e C e um labirinto com `S` (início), `E` (fim), `#` (parede) e `.`; mostre o menor número de passos de S até E (4 direções) ou -1.",
  "entrada": "3 4\nS..#\n.#..\n...E",
  "saida": "5",
  "testes": 2,
  "dica": "BFS com uma fila (collections.deque) guardando a distância de cada casa.",
  "solucao": "from collections import deque\nl, c = map(int, input().split())\ng = [input() for _ in range(l)]\ninicio = next((i, j) for i in range(l) for j in range(c) if g[i][j] == \"S\")\ndist = {inicio: 0}\nfila = deque([inicio])\nres = -1\nwhile fila:\n    i, j = fila.popleft()\n    if g[i][j] == \"E\":\n        res = dist[(i, j)]\n        break\n    for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):\n        if 0 <= a < l and 0 <= b < c and g[a][b] != \"#\" and (a, b) not in dist:\n            dist[(a, b)] = dist[(i, j)] + 1\n            fila.append((a, b))\nprint(res)",
  "partes": [
   "from collections import deque\nl, c = map(int, input().split())\ng = [input() for _ in range(l)]\ninicio = next((i, j) for i in range(l) for j in range(c) if g[i][j] == \"S\")\ndist = {inicio: 0}\nfila = deque([inicio])\nres = -1\nwhile fila:\n    i, j = fila.",
   "popleft()",
   "\n    if g[i][j] == \"E\":\n        res = dist[(i, j)]\n        break\n    for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):\n        if 0 <= a < l and 0 <= b < c and g[a][b] != \"#\" and (a, b) not in dist:\n            dist[(a, b)] = ",
   "dist[(i, j)] + 1",
   "\n            fila.append((a, b))\nprint(res)"
  ]
 },
 {
  "id": "ava19",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Mochila 0/1",
  "enunciado": "Leia a capacidade, depois N e N linhas `peso valor`. Mostre o maior valor possível sem passar da capacidade.",
  "entrada": "10\n4\n5 10\n4 40\n6 30\n3 50",
  "saida": "90",
  "testes": 2,
  "dica": "Programação dinâmica: melhor[c] para cada capacidade; percorra c de trás para frente para cada item.",
  "solucao": "cap = int(input())\nmelhor = [0] * (cap + 1)\nfor _ in range(int(input())):\n    p, v = map(int, input().split())\n    for c in range(cap, p - 1, -1):\n        melhor[c] = max(melhor[c], melhor[c - p] + v)\nprint(melhor[cap])",
  "partes": [
   "cap = int(input())\nmelhor = [0] * (cap + 1)\nfor _ in range(int(input())):\n    p, v = map(int, input().split())\n    for c in range(cap, ",
   "p - 1",
   ", -1):\n        melhor[c] = max(melhor[c], ",
   "melhor[c - p] + v",
   ")\nprint(melhor[cap])"
  ]
 },
 {
  "id": "ava20",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Distância de edição",
  "enunciado": "Leia duas palavras e mostre a distância de Levenshtein (inserções, remoções e trocas).",
  "entrada": "gato\nrato",
  "saida": "1",
  "testes": 3,
  "dica": "Tabela d[i][j]: custo para transformar os i primeiros de a nos j primeiros de b.",
  "solucao": "a, b = input(), input()\nd = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\nfor i in range(len(a) + 1):\n    d[i][0] = i\nfor j in range(len(b) + 1):\n    d[0][j] = j\nfor i in range(1, len(a) + 1):\n    for j in range(1, len(b) + 1):\n        troca = 0 if a[i - 1] == b[j - 1] else 1\n        d[i][j] = min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + troca)\nprint(d[len(a)][len(b)])",
  "partes": [
   "a, b = input(), input()\nd = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\nfor i in range(len(a) + 1):\n    d[i][0] = i\nfor j in range(len(b) + 1):\n    d[0][j] = j\nfor i in range(1, len(a) + 1):\n    for j in range(1, len(b) + 1):\n        troca = 0 if a[i - 1] == b[j - 1] else 1\n        d[i][j] = min(d[i - 1][j] + 1, d[i][j - 1] + 1, ",
   "d[i - 1][j - 1] + troca",
   ")\nprint(d[",
   "len(a)",
   "][len(b)])"
  ]
 },
 {
  "id": "ava21",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Caixa eletrônico",
  "enunciado": "Leia um saque múltiplo de 10 e mostre quantas notas de 100, 50, 20 e 10 sai (só as usadas, `100: 2`).",
  "entrada": "380",
  "saida": "100: 3\n50: 1\n20: 1\n10: 1",
  "testes": 2,
  "dica": "Mesma ideia do troco: divisão inteira e resto, da maior para a menor nota.",
  "solucao": "v = int(input())\nfor nota in (100, 50, 20, 10):\n    q, v = divmod(v, nota)\n    if q:\n        print(f\"{nota}: {q}\")",
  "partes": [
   "v = int(input())\nfor nota in (100, 50, 20, 10):\n    q, v = ",
   "divmod(v, nota)",
   "\n    if ",
   "q",
   ":\n        print(f\"{nota}: {q}\")"
  ]
 },
 {
  "id": "ava22",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Conjectura de Collatz",
  "enunciado": "Leia N e mostre quantos passos leva até chegar a 1 (par: n/2; ímpar: 3n+1).",
  "entrada": "6",
  "saida": "8",
  "testes": 3,
  "dica": "while n != 1 e um contador.",
  "solucao": "n = int(input())\npassos = 0\nwhile n != 1:\n    n = n // 2 if n % 2 == 0 else 3 * n + 1\n    passos += 1\nprint(passos)",
  "partes": [
   "n = int(input())\npassos = 0\nwhile n != ",
   "1",
   ":\n    n = n // 2 if n % 2 == 0 else ",
   "3 * n + 1",
   "\n    passos += 1\nprint(passos)"
  ]
 },
 {
  "id": "ava23",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Fila do banco",
  "enunciado": "Leia comandos até `fim`: `chega nome` entra na fila; `atende` mostra quem foi atendido (ou `fila vazia`). No fim mostre quantos ficaram.",
  "entrada": "chega ana\nchega bia\natende\natende\natende\nchega rui\nfim",
  "saida": "ana\nbia\nfila vazia\n1",
  "testes": 1,
  "dica": "collections.deque com append e popleft.",
  "solucao": "from collections import deque\nfila = deque()\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"chega\"):\n        fila.append(cmd.split()[1])\n    elif fila:\n        print(fila.popleft())\n    else:\n        print(\"fila vazia\")\nprint(len(fila))",
  "partes": [
   "from collections import deque\nfila = deque()\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"chega\"):\n        fila.append(cmd.split()[1])\n    elif fila:\n        print(fila.",
   "popleft()",
   ")\n    else:\n        print(\"fila vazia\")\nprint(",
   "len(fila)",
   ")"
  ]
 },
 {
  "id": "ava24",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Jogo da vida (1 geração)",
  "enunciado": "Leia L e C e uma grade com `#` (viva) e `.`; mostre a próxima geração (viva com 2 ou 3 vizinhas continua; morta com 3 nasce).",
  "entrada": "3 3\n.#.\n.#.\n.#.",
  "saida": "...\n###\n...",
  "testes": 1,
  "dica": "Conte as 8 vizinhas de cada casa na grade antiga e monte uma grade nova.",
  "solucao": "l, c = map(int, input().split())\ng = [input() for _ in range(l)]\nfor i in range(l):\n    linha = \"\"\n    for j in range(c):\n        viz = sum(g[a][b] == \"#\" for a in range(i - 1, i + 2) for b in range(j - 1, j + 2)\n                  if (a, b) != (i, j) and 0 <= a < l and 0 <= b < c)\n        viva = g[i][j] == \"#\"\n        linha += \"#\" if (viva and viz in (2, 3)) or (not viva and viz == 3) else \".\"\n    print(linha)",
  "partes": [
   "l, c = map(int, input().split())\ng = [input() for _ in range(l)]\nfor i in range(l):\n    linha = \"\"\n    for j in range(c):\n        viz = sum(g[a][b] == \"#\" for a in range(i - 1, i + 2) for b in range(j - 1, j + 2)\n                  if (a, b) != (i, j) and 0 <= a < l and 0 <= b < c)\n        viva = g[i][j] == \"#\"\n        linha += \"#\" if (viva and viz in ",
   "(2, 3)",
   ") or (not viva and viz == ",
   "3",
   ") else \".\"\n    print(linha)"
  ]
 },
 {
  "id": "ava25",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Robô na grade",
  "enunciado": "Um robô começa em (0, 0) virado para o norte. Leia comandos (`F` anda 1, `E` vira à esquerda, `D` vira à direita) e mostre a posição final `x y`.",
  "entrada": "FFDFF",
  "saida": "2 2",
  "testes": 3,
  "dica": "Direções em ordem horária: norte (0,1), leste (1,0), sul (0,-1), oeste (-1,0).",
  "solucao": "dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]\nx = y = d = 0\nfor cmd in input():\n    if cmd == \"F\":\n        x += dirs[d][0]\n        y += dirs[d][1]\n    elif cmd == \"D\":\n        d = (d + 1) % 4\n    else:\n        d = (d - 1) % 4\nprint(x, y)",
  "partes": [
   "dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]\nx = y = d = 0\nfor cmd in input():\n    if cmd == \"F\":\n        x += dirs[d][0]\n        y += ",
   "dirs[d][1]",
   "\n    elif cmd == \"D\":\n        d = (d + 1) % 4\n    else:\n        d = ",
   "(d - 1) % 4",
   "\nprint(x, y)"
  ]
 },
 {
  "id": "ava26",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Parcelas de empréstimo (Price)",
  "enunciado": "Leia o valor, a taxa mensal em % e o número de parcelas; mostre o valor da parcela pela tabela Price com 2 casas: PMT = V × i / (1 − (1 + i)^−n).",
  "entrada": "10000\n2\n12",
  "saida": "945.60",
  "testes": 2,
  "dica": "Converta a taxa para fração (i = taxa / 100).",
  "solucao": "v = float(input())\ni = float(input()) / 100\nn = int(input())\npmt = v * i / (1 - (1 + i) ** -n)\nprint(f\"{pmt:.2f}\")",
  "partes": [
   "v = float(input())\ni = float(input()) / ",
   "100",
   "\nn = int(input())\npmt = v * i / (1 - ",
   "(1 + i) ** -n",
   ")\nprint(f\"{pmt:.2f}\")"
  ]
 },
 {
  "id": "ava27",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Placar de campeonato",
  "enunciado": "Leia N jogos `TimeA golsA TimeB golsB`. Vitória vale 3 e empate 1. Mostre a tabela por pontos (desempate pelo nome), `time pontos`.",
  "entrada": "3\nAzul 2 Verde 1\nVerde 1 Rosa 1\nRosa 0 Azul 3",
  "saida": "Azul 6\nRosa 1\nVerde 1",
  "testes": 1,
  "dica": "Ordene com key=lambda t: (-pontos[t], t).",
  "solucao": "pontos = {}\nfor _ in range(int(input())):\n    a, ga, b, gb = input().split()\n    ga, gb = int(ga), int(gb)\n    pontos.setdefault(a, 0); pontos.setdefault(b, 0)\n    if ga > gb:\n        pontos[a] += 3\n    elif gb > ga:\n        pontos[b] += 3\n    else:\n        pontos[a] += 1; pontos[b] += 1\nfor t in sorted(pontos, key=lambda t: (-pontos[t], t)):\n    print(t, pontos[t])",
  "partes": [
   "pontos = {}\nfor _ in range(int(input())):\n    a, ga, b, gb = input().split()\n    ga, gb = int(ga), int(gb)\n    pontos.setdefault(a, 0); pontos.setdefault(b, 0)\n    if ga > gb:\n        pontos[a] += 3\n    elif gb > ga:\n        pontos[b] += ",
   "3",
   "\n    else:\n        pontos[a] += 1; pontos[b] += 1\nfor t in sorted(pontos, key=",
   "lambda t: (-pontos[t], t)",
   "):\n    print(t, pontos[t])"
  ]
 },
 {
  "id": "ava28",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Relógio que avança",
  "enunciado": "Leia um horário `hh:mm` e uma quantidade de minutos; mostre o horário depois de somar os minutos (24 h).",
  "entrada": "23:30\n45",
  "saida": "00:15",
  "testes": 3,
  "dica": "Converta tudo para minutos, some e use % (24 * 60).",
  "solucao": "h, m = map(int, input().split(\":\"))\ntotal = (h * 60 + m + int(input())) % (24 * 60)\nprint(f\"{total // 60:02d}:{total % 60:02d}\")",
  "partes": [
   "h, m = map(int, input().split(\":\"))\ntotal = (h * 60 + m + int(input())) % ",
   "(24 * 60)",
   "\nprint(f\"{total // 60:02d}:{",
   "total % 60",
   ":02d}\")"
  ]
 },
 {
  "id": "ava29",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Elevador",
  "enunciado": "Um elevador começa no andar 0. Leia os andares pedidos (separados por espaço) e mostre quantos andares ele percorre no total, atendendo na ordem.",
  "entrada": "5 2 8",
  "saida": "14",
  "testes": 2,
  "dica": "Some abs(destino - atual) e atualize o atual.",
  "solucao": "atual = 0\ntotal = 0\nfor andar in map(int, input().split()):\n    total += abs(andar - atual)\n    atual = andar\nprint(total)",
  "partes": [
   "atual = 0\ntotal = 0\nfor andar in map(int, input().split()):\n    total += ",
   "abs(andar - atual)",
   "\n    atual = ",
   "andar",
   "\nprint(total)"
  ]
 },
 {
  "id": "ava30",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Dados com semente",
  "enunciado": "Com random.seed(N), role 1000 dados (randint(1, 6)) e mostre quantas vezes cada face saiu (`1: q`).",
  "entrada": "42",
  "saida": "1: 166\n2: 172\n3: 162\n4: 165\n5: 160\n6: 175",
  "testes": 1,
  "dica": "A semente torna o sorteio repetível; conte com uma lista de 7 posições.",
  "solucao": "import random\nrandom.seed(int(input()))\ncont = [0] * 7\nfor _ in range(1000):\n    cont[random.randint(1, 6)] += 1\nfor face in range(1, 7):\n    print(f\"{face}: {cont[face]}\")",
  "partes": [
   "import random\nrandom.seed(int(input()))\ncont = [0] * 7\nfor _ in range(1000):\n    cont[",
   "random.randint(1, 6)",
   "] += 1\nfor face in range(1, ",
   "7",
   "):\n    print(f\"{face}: {cont[face]}\")"
  ]
 },
 {
  "id": "ava31",
  "nivel": "Avançado",
  "tema": "Classes",
  "titulo": "Conta bancária",
  "enunciado": "Crie a classe `Conta` com `depositar` e `sacar` (saque maior que o saldo mostra `saldo insuficiente`). Leia operações `d 100` / `s 30` até `fim` e mostre o saldo final com 2 casas.",
  "entrada": "d 100\ns 30\ns 200\nfim",
  "saida": "saldo insuficiente\n70.00",
  "testes": 1,
  "dica": "O saldo é um atributo (self.saldo) iniciado em 0 no __init__.",
  "solucao": "class Conta:\n    def __init__(self):\n        self.saldo = 0.0\n\n    def depositar(self, v):\n        self.saldo += v\n\n    def sacar(self, v):\n        if v > self.saldo:\n            print(\"saldo insuficiente\")\n        else:\n            self.saldo -= v\n\nc = Conta()\nwhile (op := input()) != \"fim\":\n    tipo, v = op.split()\n    c.depositar(float(v)) if tipo == \"d\" else c.sacar(float(v))\nprint(f\"{c.saldo:.2f}\")",
  "partes": [
   "class Conta:\n    def __init__(self):\n        self.saldo = ",
   "0.0",
   "\n\n    def depositar(self, v):\n        self.saldo += v\n\n    def sacar(self, v):\n        if v > self.saldo:\n            print(\"saldo insuficiente\")\n        else:\n            ",
   "self.saldo -= v",
   "\n\nc = Conta()\nwhile (op := input()) != \"fim\":\n    tipo, v = op.split()\n    c.depositar(float(v)) if tipo == \"d\" else c.sacar(float(v))\nprint(f\"{c.saldo:.2f}\")"
  ]
 },
 {
  "id": "ava32",
  "nivel": "Avançado",
  "tema": "Classes",
  "titulo": "Pilha como classe",
  "enunciado": "Crie a classe `Pilha` com `empilhar`, `desempilhar` e `vazia`. Leia comandos `push x`, `pop` e `fim`; cada pop mostra o valor ou `vazia`.",
  "entrada": "push 1\npush 2\npop\npop\npop\nfim",
  "saida": "2\n1\nvazia",
  "testes": 1,
  "dica": "Guarde os itens numa lista interna.",
  "solucao": "class Pilha:\n    def __init__(self):\n        self.itens = []\n\n    def empilhar(self, x):\n        self.itens.append(x)\n\n    def desempilhar(self):\n        return self.itens.pop()\n\n    def vazia(self):\n        return len(self.itens) == 0\n\np = Pilha()\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"push\"):\n        p.empilhar(cmd.split()[1])\n    else:\n        print(\"vazia\" if p.vazia() else p.desempilhar())",
  "partes": [
   "class Pilha:\n    def __init__(self):\n        self.itens = []\n\n    def empilhar(self, x):\n        self.itens.append(x)\n\n    def desempilhar(self):\n        return self.itens.",
   "pop()",
   "\n\n    def vazia(self):\n        return ",
   "len(self.itens) == 0",
   "\n\np = Pilha()\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"push\"):\n        p.empilhar(cmd.split()[1])\n    else:\n        print(\"vazia\" if p.vazia() else p.desempilhar())"
  ]
 },
 {
  "id": "ava33",
  "nivel": "Avançado",
  "tema": "Classes",
  "titulo": "Fração",
  "enunciado": "Crie a classe `Fracao` com soma que simplifica o resultado (use math.gcd) e `__str__` no formato `a/b`. Leia duas frações e mostre a soma.",
  "entrada": "1/2\n1/3",
  "saida": "5/6",
  "testes": 2,
  "dica": "a/b + c/d = (a*d + c*b) / (b*d); depois divida pelos MDC.",
  "solucao": "import math\n\nclass Fracao:\n    def __init__(self, n, d):\n        g = math.gcd(n, d)\n        self.n, self.d = n // g, d // g\n\n    def __add__(self, o):\n        return Fracao(self.n * o.d + o.n * self.d, self.d * o.d)\n\n    def __str__(self):\n        return f\"{self.n}/{self.d}\"\n\na = Fracao(*map(int, input().split(\"/\")))\nb = Fracao(*map(int, input().split(\"/\")))\nprint(a + b)",
  "partes": [
   "import math\n\nclass Fracao:\n    def __init__(self, n, d):\n        g = math.gcd(n, d)\n        self.n, self.d = n // g, ",
   "d // g",
   "\n\n    def __add__(self, o):\n        return Fracao(self.n * o.d + o.n * self.d, ",
   "self.d * o.d",
   ")\n\n    def __str__(self):\n        return f\"{self.n}/{self.d}\"\n\na = Fracao(*map(int, input().split(\"/\")))\nb = Fracao(*map(int, input().split(\"/\")))\nprint(",
   "a + b",
   ")"
  ]
 },
 {
  "id": "ava34",
  "nivel": "Avançado",
  "tema": "Classes",
  "titulo": "Retângulo e quadrado (herança)",
  "enunciado": "Crie `Retangulo(l, a)` com `area()` e `Quadrado(l)` que herda dele. Leia `r 3 4` ou `q 5` (vários, até `fim`) e mostre cada área.",
  "entrada": "r 3 4\nq 5\nfim",
  "saida": "12\n25",
  "testes": 1,
  "dica": "class Quadrado(Retangulo) e super().__init__(l, l).",
  "solucao": "class Retangulo:\n    def __init__(self, l, a):\n        self.l, self.a = l, a\n\n    def area(self):\n        return self.l * self.a\n\nclass Quadrado(Retangulo):\n    def __init__(self, l):\n        super().__init__(l, l)\n\nwhile (linha := input()) != \"fim\":\n    p = linha.split()\n    f = Retangulo(int(p[1]), int(p[2])) if p[0] == \"r\" else Quadrado(int(p[1]))\n    print(f.area())",
  "partes": [
   "class Retangulo:\n    def __init__(self, l, a):\n        self.l, self.a = l, a\n\n    def area(self):\n        return self.l * self.a\n\nclass Quadrado(",
   "Retangulo",
   "):\n    def __init__(self, l):\n        ",
   "super().__init__(l, l)",
   "\n\nwhile (linha := input()) != \"fim\":\n    p = linha.split()\n    f = Retangulo(int(p[1]), int(p[2])) if p[0] == \"r\" else Quadrado(int(p[1]))\n    print(f.area())"
  ]
 },
 {
  "id": "ava35",
  "nivel": "Avançado",
  "tema": "Classes",
  "titulo": "Carrinho de compras",
  "enunciado": "Crie `Carrinho` com `adicionar(nome, preco, qtd)` e `total()`. Leia itens `nome preco qtd` até `fim` e mostre o total com 2 casas, com 10% de desconto se passar de R$ 200.",
  "entrada": "arroz 25 2\ncarne 80 2\nfim",
  "saida": "189.00",
  "testes": 2,
  "dica": "Guarde tuplas numa lista e some preco * qtd.",
  "solucao": "class Carrinho:\n    def __init__(self):\n        self.itens = []\n\n    def adicionar(self, nome, preco, qtd):\n        self.itens.append((nome, preco, qtd))\n\n    def total(self):\n        t = sum(preco * qtd for _, preco, qtd in self.itens)\n        return t * 0.9 if t > 200 else t\n\nc = Carrinho()\nwhile (linha := input()) != \"fim\":\n    nome, preco, qtd = linha.split()\n    c.adicionar(nome, float(preco), int(qtd))\nprint(f\"{c.total():.2f}\")",
  "partes": [
   "class Carrinho:\n    def __init__(self):\n        self.itens = []\n\n    def adicionar(self, nome, preco, qtd):\n        self.itens.append((nome, preco, qtd))\n\n    def total(self):\n        t = sum(",
   "preco * qtd",
   " for _, preco, qtd in self.itens)\n        return t * 0.9 if t > ",
   "200",
   " else t\n\nc = Carrinho()\nwhile (linha := input()) != \"fim\":\n    nome, preco, qtd = linha.split()\n    c.adicionar(nome, float(preco), int(qtd))\nprint(f\"{c.total():.2f}\")"
  ]
 },
 {
  "id": "ava36",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "FizzBuzz",
  "enunciado": "Para i de 1 a N: múltiplo de 3 e 5 `FizzBuzz`, só de 3 `Fizz`, só de 5 `Buzz`, senão o número.",
  "entrada": "15",
  "saida": "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
  "testes": 1,
  "dica": "Teste o múltiplo de 15 primeiro.",
  "solucao": "for i in range(1, int(input()) + 1):\n    if i % 15 == 0:\n        print(\"FizzBuzz\")\n    elif i % 3 == 0:\n        print(\"Fizz\")\n    elif i % 5 == 0:\n        print(\"Buzz\")\n    else:\n        print(i)",
  "partes": [
   "for i in range(1, int(input()) + 1):\n    if i % ",
   "15",
   " == 0:\n        print(\"FizzBuzz\")\n    elif i % 3 == 0:\n        print(\"Fizz\")\n    elif i % 5 == 0:\n        print(",
   "\"Buzz\"",
   ")\n    else:\n        print(i)"
  ]
 },
 {
  "id": "ava37",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Número que falta",
  "enunciado": "Leia N e uma lista com os números de 1 a N exceto um; mostre o que falta.",
  "entrada": "5\n1 2 4 5",
  "saida": "3",
  "testes": 2,
  "dica": "Soma esperada n*(n+1)/2 menos a soma recebida.",
  "solucao": "n = int(input())\nv = list(map(int, input().split()))\nprint(n * (n + 1) // 2 - sum(v))",
  "partes": [
   "n = int(input())\nv = list(map(int, input().split()))\nprint(",
   "n * (n + 1) // 2",
   " - ",
   "sum(v)",
   ")"
  ]
 },
 {
  "id": "ava38",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Mover zeros para o fim",
  "enunciado": "Leia uma lista e mova os zeros para o fim mantendo a ordem dos outros elementos.",
  "entrada": "0 1 0 3 12",
  "saida": "1 3 12 0 0",
  "testes": 2,
  "dica": "Os diferentes de zero primeiro, depois a quantidade de zeros.",
  "solucao": "v = input().split()\nnao_zero = [x for x in v if x != \"0\"]\nprint(\" \".join(nao_zero + [\"0\"] * (len(v) - len(nao_zero))))",
  "partes": [
   "v = input().split()\nnao_zero = [x for x in v if x != ",
   "\"0\"",
   "]\nprint(\" \".join(nao_zero + [\"0\"] * ",
   "(len(v) - len(nao_zero))",
   "))"
  ]
 },
 {
  "id": "ava39",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Maior prefixo comum",
  "enunciado": "Leia palavras separadas por espaço e mostre o maior prefixo comum a todas (ou vazio).",
  "entrada": "flor floresta florido",
  "saida": "flor",
  "testes": 3,
  "dica": "Comece com a primeira palavra e encurte até que todas comecem com ela.",
  "solucao": "palavras = input().split()\npref = palavras[0]\nfor p in palavras[1:]:\n    while not p.startswith(pref):\n        pref = pref[:-1]\nprint(pref)",
  "partes": [
   "palavras = input().split()\npref = palavras[0]\nfor p in palavras[1:]:\n    while not p.",
   "startswith(pref)",
   ":\n        pref = ",
   "pref[:-1]",
   "\nprint(pref)"
  ]
 },
 {
  "id": "ava40",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Números romanos",
  "enunciado": "Leia um inteiro de 1 a 3999 e mostre em algarismos romanos.",
  "entrada": "1994",
  "saida": "MCMXCIV",
  "testes": 3,
  "dica": "Tabela de valores do maior para o menor, incluindo 900, 400, 90, 40, 9 e 4.",
  "solucao": "tabela = [(1000, \"M\"), (900, \"CM\"), (500, \"D\"), (400, \"CD\"), (100, \"C\"), (90, \"XC\"),\n          (50, \"L\"), (40, \"XL\"), (10, \"X\"), (9, \"IX\"), (5, \"V\"), (4, \"IV\"), (1, \"I\")]\nn = int(input())\nr = \"\"\nfor valor, letra in tabela:\n    while n >= valor:\n        r += letra\n        n -= valor\nprint(r)",
  "partes": [
   "tabela = [(1000, \"M\"), (900, \"CM\"), (500, \"D\"), (400, \"CD\"), (100, \"C\"), (90, \"XC\"),\n          (50, \"L\"), (40, \"XL\"), (10, \"X\"), (9, \"IX\"), (5, \"V\"), (4, \"IV\"), (1, \"I\")]\nn = int(input())\nr = \"\"\nfor valor, letra in tabela:\n    while n ",
   ">= valor",
   ":\n        r += letra\n        n ",
   "-= valor",
   "\nprint(r)"
  ]
 },
 {
  "id": "ava41",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Romano para inteiro",
  "enunciado": "Leia um número romano e mostre o valor inteiro.",
  "entrada": "MCMXCIV",
  "saida": "1994",
  "testes": 3,
  "dica": "Se um símbolo é menor que o seguinte, ele subtrai; senão soma.",
  "solucao": "val = {\"I\": 1, \"V\": 5, \"X\": 10, \"L\": 50, \"C\": 100, \"D\": 500, \"M\": 1000}\ns = input()\ntotal = 0\nfor i, c in enumerate(s):\n    if i + 1 < len(s) and val[c] < val[s[i + 1]]:\n        total -= val[c]\n    else:\n        total += val[c]\nprint(total)",
  "partes": [
   "val = {\"I\": 1, \"V\": 5, \"X\": 10, \"L\": 50, \"C\": 100, \"D\": 500, \"M\": 1000}\ns = input()\ntotal = 0\nfor i, c in enumerate(s):\n    if i + 1 < len(s) and val[c] < ",
   "val[s[i + 1]]",
   ":\n        total -= val[c]\n    else:\n        total ",
   "+= val[c]",
   "\nprint(total)"
  ]
 },
 {
  "id": "ava42",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Ações: melhor lucro",
  "enunciado": "Leia os preços diários de uma ação e mostre o maior lucro comprando num dia e vendendo depois (0 se não houver lucro).",
  "entrada": "7 1 5 3 6 4",
  "saida": "5",
  "testes": 2,
  "dica": "Guarde o menor preço visto até agora e o melhor lucro.",
  "solucao": "menor = float(\"inf\")\nlucro = 0\nfor p in map(int, input().split()):\n    menor = min(menor, p)\n    lucro = max(lucro, p - menor)\nprint(lucro)",
  "partes": [
   "menor = float(\"inf\")\nlucro = 0\nfor p in map(int, input().split()):\n    menor = ",
   "min(menor, p)",
   "\n    lucro = max(lucro, ",
   "p - menor",
   ")\nprint(lucro)"
  ]
 },
 {
  "id": "ava43",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Grupos de anagramas",
  "enunciado": "Leia palavras e agrupe os anagramas; mostre cada grupo (palavras em ordem alfabética, separadas por espaço), grupos em ordem alfabética.",
  "entrada": "eat tea tan ate nat bat",
  "saida": "ate eat tea\nbat\nnat tan",
  "testes": 1,
  "dica": "A chave do grupo é a palavra com as letras ordenadas.",
  "solucao": "grupos = {}\nfor p in input().split():\n    grupos.setdefault(\"\".join(sorted(p)), []).append(p)\nfor g in sorted(\" \".join(sorted(v)) for v in grupos.values()):\n    print(g)",
  "partes": [
   "grupos = {}\nfor p in input().split():\n    grupos.setdefault(",
   "\"\".join(sorted(p))",
   ", []).append(p)\nfor g in sorted(",
   "\" \".join(sorted(v)) for v in grupos.values()",
   "):\n    print(g)"
  ]
 },
 {
  "id": "ava44",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Maior substring sem repetição",
  "enunciado": "Leia um texto e mostre o tamanho da maior substring sem caracteres repetidos.",
  "entrada": "abcabcbb",
  "saida": "3",
  "testes": 4,
  "dica": "Janela deslizante: guarde a última posição de cada caractere e mova o início quando repetir.",
  "solucao": "s = input()\nultima = {}\ninicio = melhor = 0\nfor i, c in enumerate(s):\n    if c in ultima and ultima[c] >= inicio:\n        inicio = ultima[c] + 1\n    ultima[c] = i\n    melhor = max(melhor, i - inicio + 1)\nprint(melhor)",
  "partes": [
   "s = input()\nultima = {}\ninicio = melhor = 0\nfor i, c in enumerate(s):\n    if c in ultima and ultima[c] >= inicio:\n        inicio = ",
   "ultima[c] + 1",
   "\n    ultima[c] = i\n    melhor = max(melhor, ",
   "i - inicio + 1",
   ")\nprint(melhor)"
  ]
 },
 {
  "id": "ava45",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Intervalos sobrepostos",
  "enunciado": "Leia N intervalos `a b` e junte os que se sobrepõem; mostre os intervalos finais em ordem.",
  "entrada": "4\n1 3\n2 6\n8 10\n15 18",
  "saida": "1 6\n8 10\n15 18",
  "testes": 2,
  "dica": "Ordene pelo início; se o próximo começa antes do fim do último, estenda o fim.",
  "solucao": "iv = sorted(tuple(map(int, input().split())) for _ in range(int(input())))\nr = [list(iv[0])]\nfor a, b in iv[1:]:\n    if a <= r[-1][1]:\n        r[-1][1] = max(r[-1][1], b)\n    else:\n        r.append([a, b])\nfor a, b in r:\n    print(a, b)",
  "partes": [
   "iv = sorted(tuple(map(int, input().split())) for _ in range(int(input())))\nr = [list(iv[0])]\nfor a, b in iv[1:]:\n    if a <= ",
   "r[-1][1]",
   ":\n        r[-1][1] = ",
   "max(r[-1][1], b)",
   "\n    else:\n        r.append([a, b])\nfor a, b in r:\n    print(a, b)"
  ]
 }
];
