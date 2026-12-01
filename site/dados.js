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
  "id": "ini63",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Antecessor e sucessor",
  "enunciado": "Leia um inteiro e mostre o antecessor e o sucessor, um por linha.",
  "entrada": "10",
  "saida": "9\n11",
  "testes": 2,
  "dica": "n - 1 e n + 1.",
  "solucao": "n = int(input())\nprint(n - 1)\nprint(n + 1)",
  "partes": [
   "n = int(input())\nprint(",
   "n - 1",
   ")\nprint(",
   "n + 1",
   ")"
  ]
 },
 {
  "id": "ini64",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Desconto na compra",
  "enunciado": "Leia o preço e o percentual de desconto e mostre o preço final com 2 casas.",
  "entrada": "200\n15",
  "saida": "170.00",
  "testes": 2,
  "dica": "preço × (1 - desconto / 100).",
  "solucao": "preco = float(input())\nd = float(input())\nfinal = preco * (1 - d / 100)\nprint(f\"{final:.2f}\")",
  "partes": [
   "preco = float(input())\nd = float(input())\nfinal = preco * ",
   "(1 - d / 100)",
   "\nprint(f\"{final:",
   ".2f",
   "}\")"
  ]
 },
 {
  "id": "ini65",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Consumo do carro",
  "enunciado": "Leia a distância (km) e os litros gastos e mostre o consumo em km/l com 1 casa.",
  "entrada": "300\n25",
  "saida": "12.0",
  "testes": 2,
  "dica": "Consumo = distância / litros.",
  "solucao": "km = float(input())\nlitros = float(input())\nprint(f\"{km / litros:.1f}\")",
  "partes": [
   "km = float(input())\nlitros = float(input())\nprint(f\"{",
   "km / litros",
   ":.1f}\")"
  ]
 },
 {
  "id": "ini66",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Dividir a conta",
  "enunciado": "Leia o valor da conta e o número de pessoas e mostre quanto cada uma paga, com 10% de serviço, com 2 casas.",
  "entrada": "100\n4",
  "saida": "27.50",
  "testes": 2,
  "dica": "Total com serviço = conta × 1.1; depois divida.",
  "solucao": "conta = float(input())\npessoas = int(input())\ncada = conta * 1.1 / pessoas\nprint(f\"{cada:.2f}\")",
  "partes": [
   "conta = float(input())\npessoas = int(input())\ncada = conta * ",
   "1.1",
   " / ",
   "pessoas",
   "\nprint(f\"{cada:.2f}\")"
  ]
 },
 {
  "id": "ini67",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Idade em dias",
  "enunciado": "Leia uma idade em anos, meses e dias (uma linha cada) e mostre o total em dias (ano = 365, mês = 30).",
  "entrada": "1\n2\n3",
  "saida": "428",
  "testes": 2,
  "dica": "anos × 365 + meses × 30 + dias.",
  "solucao": "a = int(input())\nm = int(input())\nd = int(input())\nprint(a * 365 + m * 30 + d)",
  "partes": [
   "a = int(input())\nm = int(input())\nd = int(input())\nprint(",
   "a * 365",
   " + m * 30 + ",
   "d",
   ")"
  ]
 },
 {
  "id": "ini68",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Hipotenusa",
  "enunciado": "Leia os dois catetos e mostre a hipotenusa com 2 casas.",
  "entrada": "3\n4",
  "saida": "5.00",
  "testes": 2,
  "dica": "Teorema de Pitágoras: (a² + b²) ** 0.5.",
  "solucao": "a = float(input())\nb = float(input())\nh = (a ** 2 + b ** 2) ** 0.5\nprint(f\"{h:.2f}\")",
  "partes": [
   "a = float(input())\nb = float(input())\nh = ",
   "(a ** 2 + b ** 2) ** 0.5",
   "\nprint(f\"{h:.2f}\")"
  ]
 },
 {
  "id": "ini69",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Trocar valores",
  "enunciado": "Leia dois valores a e b e mostre-os trocados (b depois a), uma linha cada, trocando as variáveis.",
  "entrada": "1\n2",
  "saida": "2\n1",
  "testes": 2,
  "dica": "Em Python: a, b = b, a.",
  "solucao": "a = input()\nb = input()\na, b = b, a\nprint(a)\nprint(b)",
  "partes": [
   "a = input()\nb = input()\na, b = ",
   "b, a",
   "\nprint(a)\nprint(",
   "b",
   ")"
  ]
 },
 {
  "id": "ini70",
  "nivel": "Iniciante",
  "tema": "Entrada e contas",
  "titulo": "Salário com aumento",
  "enunciado": "Leia o salário. Até R$ 2.000 o aumento é de 10%; acima, de 5%. Mostre o novo salário com 2 casas.",
  "entrada": "1500",
  "saida": "1650.00",
  "testes": 3,
  "dica": "Escolha o percentual com if e aplique.",
  "solucao": "s = float(input())\npct = 0.10 if s <= 2000 else 0.05\nprint(f\"{s * (1 + pct):.2f}\")",
  "partes": [
   "s = float(input())\npct = 0.10 if s ",
   "<= 2000",
   " else 0.05\nprint(f\"{",
   "s * (1 + pct)",
   ":.2f}\")"
  ]
 },
 {
  "id": "ini71",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Número entre limites",
  "enunciado": "Leia um número e diga `dentro` se estiver entre 10 e 20 (inclusive), senão `fora`.",
  "entrada": "15",
  "saida": "dentro",
  "testes": 3,
  "dica": "Python permite 10 <= n <= 20.",
  "solucao": "n = float(input())\nprint(\"dentro\" if 10 <= n <= 20 else \"fora\")",
  "partes": [
   "n = float(input())\nprint(\"dentro\" if ",
   "10 <= n <= 20",
   " else \"fora\")"
  ]
 },
 {
  "id": "ini72",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Dia da semana",
  "enunciado": "Leia um número de 1 a 7 e mostre o dia (1 = domingo). Fora disso, `invalido`.",
  "entrada": "1",
  "saida": "domingo",
  "testes": 3,
  "dica": "Uma lista com os nomes e um teste de faixa.",
  "solucao": "dias = [\"domingo\", \"segunda\", \"terca\", \"quarta\", \"quinta\", \"sexta\", \"sabado\"]\nn = int(input())\nprint(dias[n - 1] if 1 <= n <= 7 else \"invalido\")",
  "partes": [
   "dias = [\"domingo\", \"segunda\", \"terca\", \"quarta\", \"quinta\", \"sexta\", \"sabado\"]\nn = int(input())\nprint(dias[",
   "n - 1",
   "] if ",
   "1 <= n <= 7",
   " else \"invalido\")"
  ]
 },
 {
  "id": "ini73",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Login simples",
  "enunciado": "O usuário certo é `admin` e a senha `1234`. Leia os dois e mostre `bem-vindo`, `senha incorreta` ou `usuario inexistente`.",
  "entrada": "admin\n1234",
  "saida": "bem-vindo",
  "testes": 3,
  "dica": "Primeiro teste o usuário; depois a senha.",
  "solucao": "u = input()\ns = input()\nif u != \"admin\":\n    print(\"usuario inexistente\")\nelif s == \"1234\":\n    print(\"bem-vindo\")\nelse:\n    print(\"senha incorreta\")",
  "partes": [
   "u = input()\ns = input()\nif u != \"admin\":\n    print(",
   "\"usuario inexistente\"",
   ")\nelif s == ",
   "\"1234\"",
   ":\n    print(\"bem-vindo\")\nelse:\n    print(\"senha incorreta\")"
  ]
 },
 {
  "id": "ini74",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Conceito da nota",
  "enunciado": "Leia uma nota de 0 a 100 e mostre o conceito: A (90+), B (80+), C (70+), D (60+) ou F.",
  "entrada": "95",
  "saida": "A",
  "testes": 4,
  "dica": "Teste do maior para o menor.",
  "solucao": "n = int(input())\nif n >= 90:\n    c = \"A\"\nelif n >= 80:\n    c = \"B\"\nelif n >= 70:\n    c = \"C\"\nelif n >= 60:\n    c = \"D\"\nelse:\n    c = \"F\"\nprint(c)",
  "partes": [
   "n = int(input())\nif n >= 90:\n    c = \"A\"\nelif n >= ",
   "80",
   ":\n    c = \"B\"\nelif n >= 70:\n    c = \"C\"\nelif ",
   "n >= 60",
   ":\n    c = \"D\"\nelse:\n    c = \"F\"\nprint(c)"
  ]
 },
 {
  "id": "ini75",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Quadrante do ponto",
  "enunciado": "Leia x e y e mostre o quadrante (`1`, `2`, `3`, `4`) ou `eixo` se algum for zero.",
  "entrada": "1\n1",
  "saida": "1",
  "testes": 5,
  "dica": "Trate o eixo primeiro.",
  "solucao": "x = int(input())\ny = int(input())\nif x == 0 or y == 0:\n    print(\"eixo\")\nelif x > 0 and y > 0:\n    print(1)\nelif x < 0 and y > 0:\n    print(2)\nelif x < 0:\n    print(3)\nelse:\n    print(4)",
  "partes": [
   "x = int(input())\ny = int(input())\nif x == 0 ",
   "or",
   " y == 0:\n    print(\"eixo\")\nelif x > 0 and y > 0:\n    print(1)\nelif x < 0 and ",
   "y > 0",
   ":\n    print(2)\nelif x < 0:\n    print(3)\nelse:\n    print(4)"
  ]
 },
 {
  "id": "ini76",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Tarifa de energia",
  "enunciado": "Leia o consumo em kWh: até 100 custa R$ 0,50 por kWh; de 101 a 200, R$ 0,70 por kWh no excedente; acima de 200, R$ 0,90 no excedente. Mostre o total com 2 casas.",
  "entrada": "80",
  "saida": "40.00",
  "testes": 3,
  "dica": "Faixas progressivas: some cada parte separadamente.",
  "solucao": "k = float(input())\nif k <= 100:\n    t = k * 0.5\nelif k <= 200:\n    t = 50 + (k - 100) * 0.7\nelse:\n    t = 50 + 70 + (k - 200) * 0.9\nprint(f\"{t:.2f}\")",
  "partes": [
   "k = float(input())\nif k <= 100:\n    t = k * 0.5\nelif k <= 200:\n    t = 50 + (k - 100) * ",
   "0.7",
   "\nelse:\n    t = 50 + 70 + ",
   "(k - 200) * 0.9",
   "\nprint(f\"{t:.2f}\")"
  ]
 },
 {
  "id": "ini77",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Maior de quatro",
  "enunciado": "Leia quatro números e mostre o maior, sem max.",
  "entrada": "3\n8\n1\n5",
  "saida": "8",
  "testes": 2,
  "dica": "Mesma ideia do maior de três: vá comparando com o maior até agora.",
  "solucao": "maior = int(input())\nfor _ in range(3):\n    x = int(input())\n    if x > maior:\n        maior = x\nprint(maior)",
  "partes": [
   "maior = int(input())\nfor _ in range(",
   "3",
   "):\n    x = int(input())\n    if x > maior:\n        maior = ",
   "x",
   "\nprint(maior)"
  ]
 },
 {
  "id": "ini78",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Pedra, papel e tesoura",
  "enunciado": "Leia as jogadas de dois jogadores (`pedra`, `papel`, `tesoura`) e mostre `jogador 1`, `jogador 2` ou `empate`.",
  "entrada": "pedra\ntesoura",
  "saida": "jogador 1",
  "testes": 3,
  "dica": "Um dicionário de quem vence quem: {\"pedra\": \"tesoura\", ...}.",
  "solucao": "vence = {\"pedra\": \"tesoura\", \"tesoura\": \"papel\", \"papel\": \"pedra\"}\na = input()\nb = input()\nif a == b:\n    print(\"empate\")\nelif vence[a] == b:\n    print(\"jogador 1\")\nelse:\n    print(\"jogador 2\")",
  "partes": [
   "vence = {\"pedra\": \"tesoura\", \"tesoura\": \"papel\", \"papel\": \"pedra\"}\na = input()\nb = input()\nif a == b:\n    print(\"empate\")\nelif vence[a] == ",
   "b",
   ":\n    print(\"jogador 1\")\nelse:\n    print(",
   "\"jogador 2\"",
   ")"
  ]
 },
 {
  "id": "ini79",
  "nivel": "Iniciante",
  "tema": "Decisões",
  "titulo": "Equação do 2º grau",
  "enunciado": "Leia a, b e c e mostre as raízes reais em ordem crescente (2 casas, separadas por espaço), uma só se forem iguais, ou `sem raizes reais`.",
  "entrada": "1\n-3\n2",
  "saida": "1.00 2.00",
  "testes": 3,
  "dica": "Delta = b² - 4ac; raízes = (-b ± √delta) / 2a.",
  "solucao": "a, b, c = (float(input()) for _ in range(3))\ndelta = b ** 2 - 4 * a * c\nif delta < 0:\n    print(\"sem raizes reais\")\nelif delta == 0:\n    print(f\"{-b / (2 * a):.2f}\")\nelse:\n    r1 = (-b - delta ** 0.5) / (2 * a)\n    r2 = (-b + delta ** 0.5) / (2 * a)\n    print(f\"{min(r1, r2):.2f} {max(r1, r2):.2f}\")",
  "partes": [
   "a, b, c = (float(input()) for _ in range(3))\ndelta = ",
   "b ** 2 - 4 * a * c",
   "\nif delta < 0:\n    print(\"sem raizes reais\")\nelif delta == 0:\n    print(f\"{-b / (2 * a):.2f}\")\nelse:\n    r1 = (-b - delta ** 0.5) / (2 * a)\n    r2 = (-b + ",
   "delta ** 0.5",
   ") / (2 * a)\n    print(f\"{min(r1, r2):.2f} {max(r1, r2):.2f}\")"
  ]
 },
 {
  "id": "ini80",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Soma dos ímpares",
  "enunciado": "Leia N e mostre a soma dos ímpares de 1 até N.",
  "entrada": "10",
  "saida": "25",
  "testes": 2,
  "dica": "range(1, n + 1, 2).",
  "solucao": "n = int(input())\nprint(sum(range(1, n + 1, 2)))",
  "partes": [
   "n = int(input())\nprint(sum(range(1, ",
   "n + 1",
   ", ",
   "2",
   ")))"
  ]
 },
 {
  "id": "ini81",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Múltiplos de K",
  "enunciado": "Leia N e K e mostre os múltiplos de K entre 1 e N, separados por espaço.",
  "entrada": "20\n6",
  "saida": "6 12 18",
  "testes": 2,
  "dica": "Comece em K e ande de K em K.",
  "solucao": "n = int(input())\nk = int(input())\nprint(\" \".join(str(x) for x in range(k, n + 1, k)))",
  "partes": [
   "n = int(input())\nk = int(input())\nprint(\" \".join(str(x) for x in range(",
   "k",
   ", n + 1, ",
   "k",
   ")))"
  ]
 },
 {
  "id": "ini82",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Quadrados perfeitos",
  "enunciado": "Leia N e mostre os quadrados perfeitos até N, separados por espaço.",
  "entrada": "30",
  "saida": "1 4 9 16 25",
  "testes": 2,
  "dica": "Enquanto i * i <= n.",
  "solucao": "n = int(input())\ni = 1\nr = []\nwhile i * i <= n:\n    r.append(str(i * i))\n    i += 1\nprint(\" \".join(r))",
  "partes": [
   "n = int(input())\ni = 1\nr = []\nwhile ",
   "i * i <= n",
   ":\n    r.append(str(i * i))\n    i ",
   "+= 1",
   "\nprint(\" \".join(r))"
  ]
 },
 {
  "id": "ini83",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Média até -1",
  "enunciado": "Leia notas até aparecer -1 e mostre a média com 1 casa (ou `sem notas`).",
  "entrada": "8\n6\n7\n-1",
  "saida": "7.0",
  "testes": 2,
  "dica": "Some e conte dentro de um while; cuidado com a divisão por zero.",
  "solucao": "soma = cont = 0\nwhile (x := float(input())) != -1:\n    soma += x\n    cont += 1\nprint(f\"{soma / cont:.1f}\" if cont else \"sem notas\")",
  "partes": [
   "soma = cont = 0\nwhile (x := float(input())) != ",
   "-1",
   ":\n    soma += x\n    cont += 1\nprint(f\"{soma / cont:.1f}\" if ",
   "cont",
   " else \"sem notas\")"
  ]
 },
 {
  "id": "ini84",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Número perfeito",
  "enunciado": "Diga `perfeito` se N for igual à soma dos seus divisores próprios (ex.: 6 = 1 + 2 + 3), senão `nao`.",
  "entrada": "6",
  "saida": "perfeito",
  "testes": 3,
  "dica": "Some os divisores de 1 até n - 1.",
  "solucao": "n = int(input())\nsoma = sum(d for d in range(1, n) if n % d == 0)\nprint(\"perfeito\" if soma == n else \"nao\")",
  "partes": [
   "n = int(input())\nsoma = sum(d for d in range(1, ",
   "n",
   ") if n % d == 0)\nprint(\"perfeito\" if ",
   "soma == n",
   " else \"nao\")"
  ]
 },
 {
  "id": "ini85",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Tabuada completa",
  "enunciado": "Mostre as tabuadas de 1 a N, uma linha por número, com os 10 produtos separados por espaço.",
  "entrada": "2",
  "saida": "1 2 3 4 5 6 7 8 9 10\n2 4 6 8 10 12 14 16 18 20",
  "testes": 1,
  "dica": "Dois laços aninhados: um para o número e outro para o multiplicador.",
  "solucao": "n = int(input())\nfor i in range(1, n + 1):\n    print(\" \".join(str(i * j) for j in range(1, 11)))",
  "partes": [
   "n = int(input())\nfor i in range(1, n + 1):\n    print(\" \".join(str(",
   "i * j",
   ") for j in range(1, ",
   "11",
   ")))"
  ]
 },
 {
  "id": "ini86",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Adivinhe o número",
  "enunciado": "O número secreto é 42. Leia palpites até acertar, mostrando `maior` ou `menor` a cada erro e, no fim, `acertou em N tentativas`.",
  "entrada": "50\n30\n42",
  "saida": "menor\nmaior\nacertou em 3 tentativas",
  "testes": 2,
  "dica": "while True, um contador e break no acerto.",
  "solucao": "tentativas = 0\nwhile True:\n    p = int(input())\n    tentativas += 1\n    if p == 42:\n        print(f\"acertou em {tentativas} tentativas\")\n        break\n    print(\"maior\" if p < 42 else \"menor\")",
  "partes": [
   "tentativas = 0\nwhile True:\n    p = int(input())\n    tentativas += 1\n    if p == 42:\n        print(f\"acertou em {tentativas} tentativas\")\n        ",
   "break",
   "\n    print(\"maior\" if ",
   "p < 42",
   " else \"menor\")"
  ]
 },
 {
  "id": "ini87",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Retângulo vazado",
  "enunciado": "Leia L e C e desenhe um retângulo de `#` só com a borda.",
  "entrada": "3\n4",
  "saida": "####\n#  #\n####",
  "testes": 2,
  "dica": "Primeira e última linhas cheias; no meio, # + espaços + #.",
  "solucao": "l = int(input())\nc = int(input())\nfor i in range(l):\n    if i == 0 or i == l - 1:\n        print(\"#\" * c)\n    else:\n        print(\"#\" + \" \" * (c - 2) + \"#\")",
  "partes": [
   "l = int(input())\nc = int(input())\nfor i in range(l):\n    if i == 0 or i == ",
   "l - 1",
   ":\n        print(\"#\" * c)\n    else:\n        print(\"#\" + \" \" * ",
   "(c - 2)",
   " + \"#\")"
  ]
 },
 {
  "id": "ini88",
  "nivel": "Iniciante",
  "tema": "Laços",
  "titulo": "Progressão aritmética",
  "enunciado": "Leia o primeiro termo, a razão e N; mostre os N termos e a soma (última linha).",
  "entrada": "2\n3\n5",
  "saida": "2 5 8 11 14\n40",
  "testes": 1,
  "dica": "Termo i = a1 + i × r.",
  "solucao": "a1 = int(input())\nr = int(input())\nn = int(input())\ntermos = [a1 + i * r for i in range(n)]\nprint(\" \".join(map(str, termos)))\nprint(sum(termos))",
  "partes": [
   "a1 = int(input())\nr = int(input())\nn = int(input())\ntermos = [a1 + i * ",
   "r",
   " for i in range(n)]\nprint(\" \".join(map(str, termos)))\nprint(",
   "sum(termos)",
   ")"
  ]
 },
 {
  "id": "ini89",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Começa e termina",
  "enunciado": "Leia uma palavra e diga `sim` se começa e termina com a mesma letra (sem diferenciar maiúsculas).",
  "entrada": "Arara",
  "saida": "sim",
  "testes": 2,
  "dica": "p[0] e p[-1] depois de lower().",
  "solucao": "p = input().lower()\nprint(\"sim\" if p[0] == p[-1] else \"nao\")",
  "partes": [
   "p = input().lower()\nprint(\"sim\" if p[",
   "0",
   "] == p[",
   "-1",
   "] else \"nao\")"
  ]
 },
 {
  "id": "ini90",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Contar espaços",
  "enunciado": "Leia uma frase e mostre quantos espaços ela tem.",
  "entrada": "eu gosto de python",
  "saida": "3",
  "testes": 2,
  "dica": "count(\" \").",
  "solucao": "print(input().count(\" \"))",
  "partes": [
   "print(input().",
   "count(\" \")",
   ")"
  ]
 },
 {
  "id": "ini91",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Placa de carro",
  "enunciado": "Diga `valida` se a placa estiver no padrão Mercosul `AAA0A00` (3 letras, 1 dígito, 1 letra, 2 dígitos), senão `invalida`.",
  "entrada": "BRA2E19",
  "saida": "valida",
  "testes": 3,
  "dica": "Confira o tamanho e cada posição com isalpha / isdigit.",
  "solucao": "p = input().upper()\nok = len(p) == 7 and p[:3].isalpha() and p[3].isdigit() and p[4].isalpha() and p[5:].isdigit()\nprint(\"valida\" if ok else \"invalida\")",
  "partes": [
   "p = input().upper()\nok = len(p) == 7 and p[:3].isalpha() and p[3].",
   "isdigit()",
   " and p[4].isalpha() and p[5:].",
   "isdigit()",
   "\nprint(\"valida\" if ok else \"invalida\")"
  ]
 },
 {
  "id": "ini92",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Repetir palavra",
  "enunciado": "Leia uma palavra e N e mostre a palavra repetida N vezes, separada por hífen.",
  "entrada": "oi\n3",
  "saida": "oi-oi-oi",
  "testes": 2,
  "dica": "\"-\".join([p] * n).",
  "solucao": "p = input()\nn = int(input())\nprint(\"-\".join([p] * n))",
  "partes": [
   "p = input()\nn = int(input())\nprint(",
   "\"-\".join([p] * n)",
   ")"
  ]
 },
 {
  "id": "ini93",
  "nivel": "Iniciante",
  "tema": "Textos",
  "titulo": "Alternar maiúsculas",
  "enunciado": "Leia uma palavra e alterne maiúscula e minúscula letra a letra, começando por maiúscula.",
  "entrada": "python",
  "saida": "PyThOn",
  "testes": 2,
  "dica": "Posição par: upper; ímpar: lower.",
  "solucao": "p = input()\nprint(\"\".join(c.upper() if i % 2 == 0 else c.lower() for i, c in enumerate(p)))",
  "partes": [
   "p = input()\nprint(\"\".join(c.upper() if i % 2 ",
   "== 0",
   " else c.lower() for i, c in ",
   "enumerate(p)",
   "))"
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
  "id": "int56",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Contar maiores que K",
  "enunciado": "Leia uma lista e K; mostre quantos elementos são maiores que K.",
  "entrada": "1 5 8 3 10\n4",
  "saida": "3",
  "testes": 2,
  "dica": "sum(1 for x in v if x > k).",
  "solucao": "v = list(map(int, input().split()))\nk = int(input())\nprint(sum(1 for x in v if x > k))",
  "partes": [
   "v = list(map(int, input().split()))\nk = int(input())\nprint(sum(1 for x in v if ",
   "x > k",
   "))"
  ]
 },
 {
  "id": "int57",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Produto dos elementos",
  "enunciado": "Leia uma lista de inteiros e mostre o produto de todos.",
  "entrada": "2 3 4",
  "saida": "24",
  "testes": 2,
  "dica": "Comece em 1 e multiplique.",
  "solucao": "p = 1\nfor x in map(int, input().split()):\n    p *= x\nprint(p)",
  "partes": [
   "p = ",
   "1",
   "\nfor x in map(int, input().split()):\n    p ",
   "*=",
   " x\nprint(p)"
  ]
 },
 {
  "id": "int58",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Lista sem o maior e o menor",
  "enunciado": "Leia notas e mostre a média sem a maior e a menor (como em ginástica), com 2 casas.",
  "entrada": "9 7 8 10 6",
  "saida": "8.00",
  "testes": 2,
  "dica": "Ordene e corte as pontas: sorted(v)[1:-1].",
  "solucao": "v = sorted(map(float, input().split()))\nmeio = v[1:-1]\nprint(f\"{sum(meio) / len(meio):.2f}\")",
  "partes": [
   "v = sorted(map(float, input().split()))\nmeio = v",
   "[1:-1]",
   "\nprint(f\"{sum(meio) / ",
   "len(meio)",
   ":.2f}\")"
  ]
 },
 {
  "id": "int59",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Diferença entre vizinhos",
  "enunciado": "Leia uma lista e mostre a diferença entre cada elemento e o anterior.",
  "entrada": "1 4 9 16",
  "saida": "3 5 7",
  "testes": 2,
  "dica": "zip(v, v[1:]) dá os pares de vizinhos.",
  "solucao": "v = list(map(int, input().split()))\nprint(\" \".join(str(b - a) for a, b in zip(v, v[1:])))",
  "partes": [
   "v = list(map(int, input().split()))\nprint(\" \".join(str(",
   "b - a",
   ") for a, b in zip(v, ",
   "v[1:]",
   ")))"
  ]
 },
 {
  "id": "int60",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Está ordenada?",
  "enunciado": "Diga `sim` se a lista estiver em ordem crescente (aceita iguais), senão `nao`.",
  "entrada": "1 2 2 5",
  "saida": "sim",
  "testes": 3,
  "dica": "all(a <= b for a, b in zip(v, v[1:])).",
  "solucao": "v = list(map(int, input().split()))\nprint(\"sim\" if all(a <= b for a, b in zip(v, v[1:])) else \"nao\")",
  "partes": [
   "v = list(map(int, input().split()))\nprint(\"sim\" if ",
   "all(a <= b for a, b in zip(v, v[1:]))",
   " else \"nao\")"
  ]
 },
 {
  "id": "int61",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Remover um valor",
  "enunciado": "Leia uma lista e um valor; mostre a lista sem nenhuma ocorrência dele.",
  "entrada": "1 2 3 2 4\n2",
  "saida": "1 3 4",
  "testes": 2,
  "dica": "Compreensão com if x != valor.",
  "solucao": "v = input().split()\nalvo = input()\nprint(\" \".join(x for x in v if x != alvo))",
  "partes": [
   "v = input().split()\nalvo = input()\nprint(\" \".join(x for x in v if ",
   "x != alvo",
   "))"
  ]
 },
 {
  "id": "int62",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Dividir em blocos",
  "enunciado": "Leia uma lista e K; mostre a lista em blocos de K elementos, um bloco por linha.",
  "entrada": "1 2 3 4 5 6 7\n3",
  "saida": "1 2 3\n4 5 6\n7",
  "testes": 1,
  "dica": "range(0, len(v), k) e fatias v[i:i + k].",
  "solucao": "v = input().split()\nk = int(input())\nfor i in range(0, len(v), k):\n    print(\" \".join(v[i:i + k]))",
  "partes": [
   "v = input().split()\nk = int(input())\nfor i in range(0, len(v), ",
   "k",
   "):\n    print(\" \".join(v[i:",
   "i + k",
   "]))"
  ]
 },
 {
  "id": "int63",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Intercalar listas",
  "enunciado": "Leia duas listas do mesmo tamanho e intercale-as (a1 b1 a2 b2 ...).",
  "entrada": "1 3 5\n2 4 6",
  "saida": "1 2 3 4 5 6",
  "testes": 1,
  "dica": "for x, y in zip(a, b): adicione os dois.",
  "solucao": "a = input().split()\nb = input().split()\nr = []\nfor x, y in zip(a, b):\n    r += [x, y]\nprint(\" \".join(r))",
  "partes": [
   "a = input().split()\nb = input().split()\nr = []\nfor x, y in ",
   "zip(a, b)",
   ":\n    r += ",
   "[x, y]",
   "\nprint(\" \".join(r))"
  ]
 },
 {
  "id": "int64",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Moda",
  "enunciado": "Leia uma lista e mostre o valor mais frequente (no empate, o menor).",
  "entrada": "3 1 3 2 1 3",
  "saida": "3",
  "testes": 2,
  "dica": "Conte com um dicionário e escolha por (-contagem, valor).",
  "solucao": "cont = {}\nfor x in map(int, input().split()):\n    cont[x] = cont.get(x, 0) + 1\nprint(min(cont, key=lambda x: (-cont[x], x)))",
  "partes": [
   "cont = {}\nfor x in map(int, input().split()):\n    cont[x] = cont.get(x, 0) + 1\nprint(min(cont, key=lambda x: (",
   "-cont[x]",
   ", ",
   "x",
   ")))"
  ]
 },
 {
  "id": "int65",
  "nivel": "Intermediário",
  "tema": "Listas",
  "titulo": "Mediana",
  "enunciado": "Leia uma lista de números e mostre a mediana com 1 casa.",
  "entrada": "3 1 2",
  "saida": "2.0",
  "testes": 2,
  "dica": "Ordene; com tamanho par, média dos dois do meio.",
  "solucao": "v = sorted(map(float, input().split()))\nn = len(v)\nm = v[n // 2] if n % 2 == 1 else (v[n // 2 - 1] + v[n // 2]) / 2\nprint(f\"{m:.1f}\")",
  "partes": [
   "v = sorted(map(float, input().split()))\nn = len(v)\nm = v[n // 2] if n % 2 == ",
   "1",
   " else (v[n // 2 - 1] + ",
   "v[n // 2]",
   ") / 2\nprint(f\"{m:.1f}\")"
  ]
 },
 {
  "id": "int66",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função fatorial",
  "enunciado": "Escreva `fatorial(n)` e mostre os fatoriais de 0 a N, um por linha.",
  "entrada": "4",
  "saida": "1\n1\n2\n6\n24",
  "testes": 1,
  "dica": "A função usa um laço; o programa chama para cada i.",
  "solucao": "def fatorial(n):\n    r = 1\n    for i in range(2, n + 1):\n        r *= i\n    return r\n\nfor i in range(int(input()) + 1):\n    print(fatorial(i))",
  "partes": [
   "def fatorial(n):\n    r = 1\n    for i in range(2, n + 1):\n        r *= i\n    return ",
   "r",
   "\n\nfor i in range(int(input()) + 1):\n    print(",
   "fatorial(i)",
   ")"
  ]
 },
 {
  "id": "int67",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função contar vogais",
  "enunciado": "Escreva `conta_vogais(s)` e mostre, para cada palavra da frase, `palavra: n`.",
  "entrada": "ola mundo bonito",
  "saida": "ola: 2\nmundo: 2\nbonito: 3",
  "testes": 1,
  "dica": "sum(1 for c in s.lower() if c in \"aeiou\").",
  "solucao": "def conta_vogais(s):\n    return sum(1 for c in s.lower() if c in \"aeiou\")\n\nfor p in input().split():\n    print(f\"{p}: {conta_vogais(p)}\")",
  "partes": [
   "def conta_vogais(s):\n    return sum(1 for c in s.lower() if c ",
   "in \"aeiou\"",
   ")\n\nfor p in input().split():\n    print(f\"{p}: {",
   "conta_vogais(p)",
   "}\")"
  ]
 },
 {
  "id": "int68",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função é_palíndromo",
  "enunciado": "Escreva `eh_palindromo(s)` e mostre quantas palavras palíndromas há na frase.",
  "entrada": "ana viu o radar e a arara",
  "saida": "6",
  "testes": 2,
  "dica": "return s == s[::-1].",
  "solucao": "def eh_palindromo(s):\n    return s == s[::-1]\n\nprint(sum(1 for p in input().split() if eh_palindromo(p)))",
  "partes": [
   "def eh_palindromo(s):\n    return ",
   "s == s[::-1]",
   "\n\nprint(sum(1 for p in input().split() if ",
   "eh_palindromo(p)",
   "))"
  ]
 },
 {
  "id": "int69",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função com *args",
  "enunciado": "Escreva `media(*valores)` que aceita qualquer quantidade de números. Leia uma linha de números e mostre a média com 2 casas.",
  "entrada": "1 2 3 4",
  "saida": "2.50",
  "testes": 2,
  "dica": "Chame com media(*lista) para espalhar a lista.",
  "solucao": "def media(*valores):\n    return sum(valores) / len(valores)\n\nnums = list(map(float, input().split()))\nprint(f\"{media(*nums):.2f}\")",
  "partes": [
   "def media(",
   "*valores",
   "):\n    return sum(valores) / len(valores)\n\nnums = list(map(float, input().split()))\nprint(f\"{media(",
   "*nums",
   "):.2f}\")"
  ]
 },
 {
  "id": "int70",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função que recebe função",
  "enunciado": "Escreva `aplicar(f, lista)` que devolve uma lista com f aplicada a cada item. Use-a para mostrar o quadrado de cada número lido.",
  "entrada": "1 2 3",
  "saida": "1 4 9",
  "testes": 1,
  "dica": "Passe uma lambda: aplicar(lambda x: x * x, nums).",
  "solucao": "def aplicar(f, lista):\n    return [f(x) for x in lista]\n\nnums = list(map(int, input().split()))\nprint(\" \".join(map(str, aplicar(lambda x: x * x, nums))))",
  "partes": [
   "def aplicar(f, lista):\n    return [",
   "f(x)",
   " for x in lista]\n\nnums = list(map(int, input().split()))\nprint(\" \".join(map(str, aplicar(",
   "lambda x: x * x",
   ", nums))))"
  ]
 },
 {
  "id": "int71",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Validar data",
  "enunciado": "Escreva `data_valida(d, m, a)` (considere bissextos) e diga `valida` ou `invalida` para a data lida `dd/mm/aaaa`.",
  "entrada": "29/02/2024",
  "saida": "valida",
  "testes": 4,
  "dica": "Uma lista com os dias de cada mês; fevereiro ganha 29 no bissexto.",
  "solucao": "def bissexto(a):\n    return a % 4 == 0 and a % 100 != 0 or a % 400 == 0\n\ndef data_valida(d, m, a):\n    dias = [31, 29 if bissexto(a) else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\n    return 1 <= m <= 12 and 1 <= d <= dias[m - 1]\n\nd, m, a = map(int, input().split(\"/\"))\nprint(\"valida\" if data_valida(d, m, a) else \"invalida\")",
  "partes": [
   "def bissexto(a):\n    return a % 4 == 0 and a % 100 != 0 or a % 400 == 0\n\ndef data_valida(d, m, a):\n    dias = [31, 29 if ",
   "bissexto(a)",
   " else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\n    return 1 <= m <= 12 and 1 <= d <= ",
   "dias[m - 1]",
   "\n\nd, m, a = map(int, input().split(\"/\"))\nprint(\"valida\" if data_valida(d, m, a) else \"invalida\")"
  ]
 },
 {
  "id": "int72",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Função recursiva de soma",
  "enunciado": "Escreva `soma_lista(v)` recursiva (sem sum) e mostre a soma da lista lida.",
  "entrada": "1 2 3 4",
  "saida": "10",
  "testes": 2,
  "dica": "Base: lista vazia soma 0; passo: v[0] + soma_lista(v[1:]).",
  "solucao": "def soma_lista(v):\n    if not v:\n        return 0\n    return v[0] + soma_lista(v[1:])\n\nprint(soma_lista(list(map(int, input().split()))))",
  "partes": [
   "def soma_lista(v):\n    if not v:\n        return ",
   "0",
   "\n    return v[0] + ",
   "soma_lista(v[1:])",
   "\n\nprint(soma_lista(list(map(int, input().split()))))"
  ]
 },
 {
  "id": "int73",
  "nivel": "Intermediário",
  "tema": "Funções",
  "titulo": "Decimal para qualquer base",
  "enunciado": "Escreva `converter(n, base)` (base de 2 a 16, dígitos 0-9A-F) e mostre o resultado.",
  "entrada": "255\n16",
  "saida": "FF",
  "testes": 3,
  "dica": "Mesma ideia do binário, usando \"0123456789ABCDEF\"[n % base].",
  "solucao": "def converter(n, base):\n    digitos = \"0123456789ABCDEF\"\n    if n == 0:\n        return \"0\"\n    r = \"\"\n    while n > 0:\n        r = digitos[n % base] + r\n        n //= base\n    return r\n\nprint(converter(int(input()), int(input())))",
  "partes": [
   "def converter(n, base):\n    digitos = \"0123456789ABCDEF\"\n    if n == 0:\n        return \"0\"\n    r = \"\"\n    while n > 0:\n        r = digitos[",
   "n % base",
   "] + r\n        n ",
   "//= base",
   "\n    return r\n\nprint(converter(int(input()), int(input())))"
  ]
 },
 {
  "id": "int74",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Letras em comum",
  "enunciado": "Leia duas palavras e mostre as letras que aparecem nas duas, em ordem alfabética, sem repetição.",
  "entrada": "banana\ncabana",
  "saida": "abn",
  "testes": 2,
  "dica": "set(a) & set(b).",
  "solucao": "a = input()\nb = input()\nprint(\"\".join(sorted(set(a) & set(b))))",
  "partes": [
   "a = input()\nb = input()\nprint(\"\".join(sorted(",
   "set(a) & set(b)",
   ")))"
  ]
 },
 {
  "id": "int75",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Todas as letras",
  "enunciado": "Diga `sim` se a frase usar todas as letras de a a z (pangrama), senão `nao`.",
  "entrada": "the quick brown fox jumps over the lazy dog",
  "saida": "sim",
  "testes": 2,
  "dica": "O conjunto das letras da frase precisa conter string.ascii_lowercase.",
  "solucao": "import string\nletras = set(input().lower())\nprint(\"sim\" if set(string.ascii_lowercase) <= letras else \"nao\")",
  "partes": [
   "import string\nletras = set(input().lower())\nprint(\"sim\" if set(string.ascii_lowercase) ",
   "<=",
   " ",
   "letras",
   " else \"nao\")"
  ]
 },
 {
  "id": "int76",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Inverter dicionário",
  "enunciado": "Leia pares `chave valor` até `fim` e mostre o dicionário invertido (valor → chave), ordenado pelo novo índice.",
  "entrada": "a 1\nb 2\nc 3\nfim",
  "saida": "1 a\n2 b\n3 c",
  "testes": 1,
  "dica": "{v: k for k, v in d.items()}.",
  "solucao": "d = {}\nwhile (linha := input()) != \"fim\":\n    k, v = linha.split()\n    d[k] = v\ninv = {v: k for k, v in d.items()}\nfor v in sorted(inv):\n    print(v, inv[v])",
  "partes": [
   "d = {}\nwhile (linha := input()) != \"fim\":\n    k, v = linha.split()\n    d[k] = v\ninv = {",
   "v: k",
   " for k, v in d.items()}\nfor v in ",
   "sorted(inv)",
   ":\n    print(v, inv[v])"
  ]
 },
 {
  "id": "int77",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Contagem de votos",
  "enunciado": "Leia votos (nomes) até `fim` e mostre o vencedor e a quantidade de votos; empate: `empate`.",
  "entrada": "ana\nbia\nana\nfim",
  "saida": "ana 2",
  "testes": 2,
  "dica": "Conte e veja se o maior número aparece só uma vez.",
  "solucao": "votos = {}\nwhile (v := input()) != \"fim\":\n    votos[v] = votos.get(v, 0) + 1\nmaior = max(votos.values())\nvencedores = [n for n, q in votos.items() if q == maior]\nprint(f\"{vencedores[0]} {maior}\" if len(vencedores) == 1 else \"empate\")",
  "partes": [
   "votos = {}\nwhile (v := input()) != \"fim\":\n    votos[v] = votos.get(v, 0) + 1\nmaior = max(votos.values())\nvencedores = [n for n, q in votos.items() if q == ",
   "maior",
   "]\nprint(f\"{vencedores[0]} {maior}\" if len(vencedores) == ",
   "1",
   " else \"empate\")"
  ]
 },
 {
  "id": "int78",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Tradutor simples",
  "enunciado": "Use o dicionário {\"hello\": \"ola\", \"world\": \"mundo\", \"good\": \"bom\", \"day\": \"dia\"}. Traduza a frase lida; palavra desconhecida fica entre colchetes.",
  "entrada": "hello world",
  "saida": "ola mundo",
  "testes": 2,
  "dica": "d.get(p, f\"[{p}]\").",
  "solucao": "d = {\"hello\": \"ola\", \"world\": \"mundo\", \"good\": \"bom\", \"day\": \"dia\"}\nprint(\" \".join(d.get(p, f\"[{p}]\") for p in input().split()))",
  "partes": [
   "d = {\"hello\": \"ola\", \"world\": \"mundo\", \"good\": \"bom\", \"day\": \"dia\"}\nprint(\" \".join(d.",
   "get(p, f\"[{p}]\")",
   " for p in input().",
   "split()",
   "))"
  ]
 },
 {
  "id": "int79",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Elementos únicos",
  "enunciado": "Leia uma lista e mostre os valores que aparecem exatamente uma vez, na ordem original.",
  "entrada": "4 5 4 6 7 5",
  "saida": "6 7",
  "testes": 2,
  "dica": "Conte primeiro, depois filtre os de contagem 1.",
  "solucao": "v = input().split()\ncont = {}\nfor x in v:\n    cont[x] = cont.get(x, 0) + 1\nprint(\" \".join(x for x in v if cont[x] == 1))",
  "partes": [
   "v = input().split()\ncont = {}\nfor x in v:\n    cont[x] = cont.get(x, 0) + 1\nprint(\" \".join(x for x in v if cont[x] == ",
   "1",
   "))"
  ]
 },
 {
  "id": "int80",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Duplicata mais próxima",
  "enunciado": "Leia uma lista e mostre o primeiro valor que se repete (aquele cuja segunda aparição vem antes), ou `nenhum`.",
  "entrada": "2 5 1 2 3 5 1",
  "saida": "2",
  "testes": 2,
  "dica": "Percorra guardando o que já viu num conjunto.",
  "solucao": "vistos = set()\nfor x in input().split():\n    if x in vistos:\n        print(x)\n        break\n    vistos.add(x)\nelse:\n    print(\"nenhum\")",
  "partes": [
   "vistos = set()\nfor x in input().split():\n    if x ",
   "in vistos",
   ":\n        print(x)\n        break\n    vistos.add(x)\n",
   "else",
   ":\n    print(\"nenhum\")"
  ]
 },
 {
  "id": "int81",
  "nivel": "Intermediário",
  "tema": "Dicionários e conjuntos",
  "titulo": "Índice de palavras",
  "enunciado": "Leia linhas de texto até `fim` e mostre, para cada palavra (ordem alfabética), as linhas em que aparece (`palavra: 1 3`).",
  "entrada": "o gato\no rato\ngato preto\nfim",
  "saida": "gato: 1 3\no: 1 2\npreto: 3\nrato: 2",
  "testes": 1,
  "dica": "Dicionário palavra → lista de números de linha (sem repetir a mesma linha).",
  "solucao": "indice = {}\nn = 0\nwhile (linha := input()) != \"fim\":\n    n += 1\n    for p in set(linha.split()):\n        indice.setdefault(p, []).append(n)\nfor p in sorted(indice):\n    print(f\"{p}: {\" \".join(map(str, indice[p]))}\")",
  "partes": [
   "indice = {}\nn = 0\nwhile (linha := input()) != \"fim\":\n    n += 1\n    for p in set(linha.split()):\n        indice.setdefault(p, []).append(",
   "n",
   ")\nfor p in sorted(indice):\n    print(f\"{p}: {",
   "\" \".join(map(str, indice[p]))",
   "}\")"
  ]
 },
 {
  "id": "int82",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Contar frases",
  "enunciado": "Leia um texto e mostre quantas frases ele tem (terminadas em `.`, `!` ou `?`).",
  "entrada": "Oi. Tudo bem? Que bom!",
  "saida": "3",
  "testes": 2,
  "dica": "Conte os caracteres que terminam frases.",
  "solucao": "t = input()\nprint(sum(1 for c in t if c in \".!?\"))",
  "partes": [
   "t = input()\nprint(sum(1 for c in t if c ",
   "in \".!?\"",
   "))"
  ]
 },
 {
  "id": "int83",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Camel case para snake case",
  "enunciado": "Leia um nome em camelCase e converta para snake_case.",
  "entrada": "nomeDoCliente",
  "saida": "nome_do_cliente",
  "testes": 2,
  "dica": "Antes de cada maiúscula, coloque _ e passe a letra para minúscula.",
  "solucao": "s = input()\nr = \"\"\nfor c in s:\n    r += \"_\" + c.lower() if c.isupper() else c\nprint(r)",
  "partes": [
   "s = input()\nr = \"\"\nfor c in s:\n    r += ",
   "\"_\" + c.lower()",
   " if c.isupper() else c\nprint(r)"
  ]
 },
 {
  "id": "int84",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Snake case para camel case",
  "enunciado": "Leia um nome em snake_case e converta para camelCase.",
  "entrada": "nome_do_cliente",
  "saida": "nomeDoCliente",
  "testes": 2,
  "dica": "Separe por _; a primeira parte fica igual, as outras ganham inicial maiúscula.",
  "solucao": "partes = input().split(\"_\")\nprint(partes[0] + \"\".join(p.capitalize() for p in partes[1:]))",
  "partes": [
   "partes = input().split(\"_\")\nprint(partes[0] + \"\".join(",
   "p.capitalize()",
   " for p in ",
   "partes[1:]",
   "))"
  ]
 },
 {
  "id": "int85",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Justificar à direita",
  "enunciado": "Leia N e depois N palavras (uma por linha); mostre-as alinhadas à direita pelo tamanho da maior.",
  "entrada": "3\nsol\nmarte\nlua",
  "saida": "  sol\nmarte\n  lua",
  "testes": 1,
  "dica": "rjust(largura) completa com espaços à esquerda.",
  "solucao": "palavras = [input() for _ in range(int(input()))]\nlarg = max(len(p) for p in palavras)\nfor p in palavras:\n    print(p.rjust(larg))",
  "partes": [
   "palavras = [input() for _ in range(int(input()))]\nlarg = max(",
   "len(p) for p in palavras",
   ")\nfor p in palavras:\n    print(p.",
   "rjust(larg)",
   ")"
  ]
 },
 {
  "id": "int86",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Frequência de palavras top 3",
  "enunciado": "Leia um texto e mostre as 3 palavras mais frequentes (empate: ordem alfabética), `palavra n`.",
  "entrada": "a b c a b a d d d d",
  "saida": "d 4\na 3\nb 2",
  "testes": 1,
  "dica": "Ordene os itens por (-contagem, palavra).",
  "solucao": "cont = {}\nfor p in input().split():\n    cont[p] = cont.get(p, 0) + 1\nfor p, n in sorted(cont.items(), key=lambda t: (-t[1], t[0]))[:3]:\n    print(p, n)",
  "partes": [
   "cont = {}\nfor p in input().split():\n    cont[p] = cont.get(p, 0) + 1\nfor p, n in sorted(cont.items(), key=lambda t: (",
   "-t[1]",
   ", t[0]))",
   "[:3]",
   ":\n    print(p, n)"
  ]
 },
 {
  "id": "int87",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Ocultar e-mail",
  "enunciado": "Leia um e-mail e mostre o usuário só com a primeira e a última letra e `***` no meio (`ana.souza@x.com` vira `a***a@x.com`).",
  "entrada": "ana.souza@x.com",
  "saida": "a***a@x.com",
  "testes": 2,
  "dica": "Separe em usuário e domínio com split(\"@\").",
  "solucao": "usuario, dominio = input().split(\"@\")\nprint(usuario[0] + \"***\" + usuario[-1] + \"@\" + dominio)",
  "partes": [
   "usuario, dominio = input().",
   "split(\"@\")",
   "\nprint(usuario[0] + \"***\" + ",
   "usuario[-1]",
   " + \"@\" + dominio)"
  ]
 },
 {
  "id": "int88",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Isograma",
  "enunciado": "Diga `sim` se a palavra não tiver letras repetidas (ignore maiúsculas), senão `nao`.",
  "entrada": "python",
  "saida": "sim",
  "testes": 3,
  "dica": "Compare len(set(p)) com len(p).",
  "solucao": "p = input().lower()\nprint(\"sim\" if len(set(p)) == len(p) else \"nao\")",
  "partes": [
   "p = input().lower()\nprint(\"sim\" if ",
   "len(set(p)) == len(p)",
   " else \"nao\")"
  ]
 },
 {
  "id": "int89",
  "nivel": "Intermediário",
  "tema": "Textos",
  "titulo": "Somar números do texto",
  "enunciado": "Leia um texto e some todos os números inteiros que aparecem nele.",
  "entrada": "tenho 3 gatos e 12 peixes",
  "saida": "15",
  "testes": 3,
  "dica": "Percorra acumulando dígitos num número atual; ao achar um não dígito, some e zere.",
  "solucao": "t = input() + \" \"\natual = \"\"\ntotal = 0\nfor c in t:\n    if c.isdigit():\n        atual += c\n    elif atual:\n        total += int(atual)\n        atual = \"\"\nprint(total)",
  "partes": [
   "t = input() + \" \"\natual = \"\"\ntotal = 0\nfor c in t:\n    if c.isdigit():\n        atual ",
   "+= c",
   "\n    elif atual:\n        total += ",
   "int(atual)",
   "\n        atual = \"\"\nprint(total)"
  ]
 },
 {
  "id": "int90",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Maior da matriz e posição",
  "enunciado": "Leia L e C e a matriz; mostre o maior valor e a linha e coluna dele (a primeira ocorrência).",
  "entrada": "2 3\n1 9 3\n9 5 6",
  "saida": "9 0 1",
  "testes": 1,
  "dica": "Dois laços guardando o maior e os índices.",
  "solucao": "l, c = map(int, input().split())\nm = [list(map(int, input().split())) for _ in range(l)]\nmelhor = (m[0][0], 0, 0)\nfor i in range(l):\n    for j in range(c):\n        if m[i][j] > melhor[0]:\n            melhor = (m[i][j], i, j)\nprint(*melhor)",
  "partes": [
   "l, c = map(int, input().split())\nm = [list(map(int, input().split())) for _ in range(l)]\nmelhor = (m[0][0], 0, 0)\nfor i in range(l):\n    for j in range(c):\n        if m[i][j] > ",
   "melhor[0]",
   ":\n            melhor = (m[i][j], ",
   "i, j",
   ")\nprint(*melhor)"
  ]
 },
 {
  "id": "int91",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Somar duas matrizes",
  "enunciado": "Leia L e C e duas matrizes L × C; mostre a soma.",
  "entrada": "2 2\n1 2\n3 4\n5 6\n7 8",
  "saida": "6 8\n10 12",
  "testes": 1,
  "dica": "Some elemento a elemento com zip.",
  "solucao": "l, c = map(int, input().split())\na = [list(map(int, input().split())) for _ in range(l)]\nb = [list(map(int, input().split())) for _ in range(l)]\nfor la, lb in zip(a, b):\n    print(\" \".join(str(x + y) for x, y in zip(la, lb)))",
  "partes": [
   "l, c = map(int, input().split())\na = [list(map(int, input().split())) for _ in range(l)]\nb = [list(map(int, input().split())) for _ in range(l)]\nfor la, lb in zip(a, b):\n    print(\" \".join(str(",
   "x + y",
   ") for x, y in ",
   "zip(la, lb)",
   "))"
  ]
 },
 {
  "id": "int92",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Girar 90 graus",
  "enunciado": "Leia N e uma matriz N × N e mostre-a girada 90° no sentido horário.",
  "entrada": "3\n1 2 3\n4 5 6\n7 8 9",
  "saida": "7 4 1\n8 5 2\n9 6 3",
  "testes": 1,
  "dica": "A linha j do resultado é a coluna j lida de baixo para cima.",
  "solucao": "n = int(input())\nm = [input().split() for _ in range(n)]\nfor j in range(n):\n    print(\" \".join(m[i][j] for i in range(n - 1, -1, -1)))",
  "partes": [
   "n = int(input())\nm = [input().split() for _ in range(n)]\nfor j in range(n):\n    print(\" \".join(m[i][j] for i in range(",
   "n - 1",
   ", -1, ",
   "-1",
   ")))"
  ]
 },
 {
  "id": "int93",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Triângulo de Pascal",
  "enunciado": "Leia N e mostre as N primeiras linhas do triângulo de Pascal.",
  "entrada": "5",
  "saida": "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1",
  "testes": 1,
  "dica": "Cada linha nova: 1, a soma dos vizinhos da anterior, 1.",
  "solucao": "linha = [1]\nfor _ in range(int(input())):\n    print(\" \".join(map(str, linha)))\n    linha = [1] + [linha[i] + linha[i + 1] for i in range(len(linha) - 1)] + [1]",
  "partes": [
   "linha = [1]\nfor _ in range(int(input())):\n    print(\" \".join(map(str, linha)))\n    linha = [1] + [linha[i] + ",
   "linha[i + 1]",
   " for i in range(len(linha) - 1)] + ",
   "[1]",
   ""
  ]
 },
 {
  "id": "int94",
  "nivel": "Intermediário",
  "tema": "Matrizes",
  "titulo": "Quadrado mágico",
  "enunciado": "Leia N e uma matriz N × N e diga `sim` se todas as linhas, colunas e as duas diagonais tiverem a mesma soma.",
  "entrada": "3\n2 7 6\n9 5 1\n4 3 8",
  "saida": "sim",
  "testes": 2,
  "dica": "Junte todas as somas num conjunto: precisa ter tamanho 1.",
  "solucao": "n = int(input())\nm = [list(map(int, input().split())) for _ in range(n)]\nsomas = {sum(linha) for linha in m}\nsomas |= {sum(m[i][j] for i in range(n)) for j in range(n)}\nsomas |= {sum(m[i][i] for i in range(n)), sum(m[i][n - 1 - i] for i in range(n))}\nprint(\"sim\" if len(somas) == 1 else \"nao\")",
  "partes": [
   "n = int(input())\nm = [list(map(int, input().split())) for _ in range(n)]\nsomas = {sum(linha) for linha in m}\nsomas |= {sum(m[i][j] for i in range(n)) for j in range(n)}\nsomas |= {sum(m[i][i] for i in range(n)), sum(m[i][",
   "n - 1 - i",
   "] for i in range(n))}\nprint(\"sim\" if len(somas) == ",
   "1",
   " else \"nao\")"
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
 },
 {
  "id": "ava46",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Maior elemento recursivo",
  "enunciado": "Escreva `maior(v)` recursiva (sem max) e mostre o maior da lista.",
  "entrada": "3 9 2 7",
  "saida": "9",
  "testes": 2,
  "dica": "Base: um elemento. Passo: compare v[0] com maior(v[1:]).",
  "solucao": "def maior(v):\n    if len(v) == 1:\n        return v[0]\n    resto = maior(v[1:])\n    return v[0] if v[0] > resto else resto\n\nprint(maior(list(map(int, input().split()))))",
  "partes": [
   "def maior(v):\n    if len(v) == 1:\n        return ",
   "v[0]",
   "\n    resto = ",
   "maior(v[1:])",
   "\n    return v[0] if v[0] > resto else resto\n\nprint(maior(list(map(int, input().split()))))"
  ]
 },
 {
  "id": "ava47",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Inverter texto recursivo",
  "enunciado": "Escreva `inverter(s)` recursiva e mostre o texto invertido.",
  "entrada": "python",
  "saida": "nohtyp",
  "testes": 2,
  "dica": "inverter(s[1:]) + s[0].",
  "solucao": "def inverter(s):\n    if len(s) <= 1:\n        return s\n    return inverter(s[1:]) + s[0]\n\nprint(inverter(input()))",
  "partes": [
   "def inverter(s):\n    if len(s) <= 1:\n        return s\n    return ",
   "inverter(s[1:])",
   " + ",
   "s[0]",
   "\n\nprint(inverter(input()))"
  ]
 },
 {
  "id": "ava48",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Busca binária recursiva",
  "enunciado": "Faça a busca binária de forma recursiva e mostre a posição ou -1.",
  "entrada": "2 4 6 8 10 12\n10",
  "saida": "4",
  "testes": 2,
  "dica": "Passe lo e hi como parâmetros; o caso base é lo > hi.",
  "solucao": "def busca(v, x, lo, hi):\n    if lo > hi:\n        return -1\n    m = (lo + hi) // 2\n    if v[m] == x:\n        return m\n    if v[m] < x:\n        return busca(v, x, m + 1, hi)\n    return busca(v, x, lo, m - 1)\n\nv = list(map(int, input().split()))\nprint(busca(v, int(input()), 0, len(v) - 1))",
  "partes": [
   "def busca(v, x, lo, hi):\n    if lo > hi:\n        return ",
   "-1",
   "\n    m = (lo + hi) // 2\n    if v[m] == x:\n        return m\n    if v[m] < x:\n        return busca(v, x, ",
   "m + 1",
   ", hi)\n    return busca(v, x, lo, ",
   "m - 1",
   ")\n\nv = list(map(int, input().split()))\nprint(busca(v, int(input()), 0, len(v) - 1))"
  ]
 },
 {
  "id": "ava49",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Todos os subconjuntos",
  "enunciado": "Leia letras distintas (ex.: `abc`) e mostre todos os subconjuntos em ordem alfabética, um por linha (o vazio aparece como `-`).",
  "entrada": "ab",
  "saida": "-\na\nab\nb",
  "testes": 2,
  "dica": "Cada letra entra ou não entra: subconj(resto) com e sem a primeira.",
  "solucao": "def subconj(s):\n    if not s:\n        return [\"\"]\n    resto = subconj(s[1:])\n    return resto + [s[0] + r for r in resto]\n\nfor x in sorted(subconj(input())):\n    print(x or \"-\")",
  "partes": [
   "def subconj(s):\n    if not s:\n        return [\"\"]\n    resto = ",
   "subconj(s[1:])",
   "\n    return resto + [",
   "s[0] + r",
   " for r in resto]\n\nfor x in sorted(subconj(input())):\n    print(x or \"-\")"
  ]
 },
 {
  "id": "ava50",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "N-rainhas (contagem)",
  "enunciado": "Leia N e mostre de quantas formas dá para colocar N rainhas num tabuleiro N × N sem ataques.",
  "entrada": "4",
  "saida": "2",
  "testes": 3,
  "dica": "Coloque uma rainha por linha; guarde colunas e diagonais ocupadas em conjuntos.",
  "solucao": "def resolver(lin, n, cols, d1, d2):\n    if lin == n:\n        return 1\n    total = 0\n    for c in range(n):\n        if c in cols or (lin - c) in d1 or (lin + c) in d2:\n            continue\n        total += resolver(lin + 1, n, cols | {c}, d1 | {lin - c}, d2 | {lin + c})\n    return total\n\nprint(resolver(0, int(input()), set(), set(), set()))",
  "partes": [
   "def resolver(lin, n, cols, d1, d2):\n    if lin == n:\n        return 1\n    total = 0\n    for c in range(n):\n        if c in cols or (lin - c) in d1 or ",
   "(lin + c) in d2",
   ":\n            continue\n        total += resolver(lin + 1, n, cols | {c}, d1 | {lin - c}, ",
   "d2 | {lin + c}",
   ")\n    return total\n\nprint(resolver(0, int(input()), set(), set(), set()))"
  ]
 },
 {
  "id": "ava51",
  "nivel": "Avançado",
  "tema": "Recursão",
  "titulo": "Caminhos na grade",
  "enunciado": "Leia L e C e mostre quantos caminhos existem do canto superior esquerdo ao inferior direito andando só para a direita ou para baixo (com memória).",
  "entrada": "2 2",
  "saida": "2",
  "testes": 3,
  "dica": "caminhos(l, c) = caminhos(l - 1, c) + caminhos(l, c - 1); linha ou coluna 1 tem um caminho só.",
  "solucao": "from functools import lru_cache\n\n@lru_cache(None)\ndef caminhos(l, c):\n    if l == 1 or c == 1:\n        return 1\n    return caminhos(l - 1, c) + caminhos(l, c - 1)\n\nl, c = map(int, input().split())\nprint(caminhos(l, c))",
  "partes": [
   "from functools import lru_cache\n\n@lru_cache(None)\ndef caminhos(l, c):\n    if l == 1 or c == 1:\n        return ",
   "1",
   "\n    return caminhos(l - 1, c) + ",
   "caminhos(l, c - 1)",
   "\n\nl, c = map(int, input().split())\nprint(caminhos(l, c))"
  ]
 },
 {
  "id": "ava52",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Selection sort",
  "enunciado": "Ordene com selection sort (ache o menor e troque com a posição atual).",
  "entrada": "64 25 12 22 11",
  "saida": "11 12 22 25 64",
  "testes": 1,
  "dica": "Para cada i, procure o índice do menor de v[i:].",
  "solucao": "v = list(map(int, input().split()))\nfor i in range(len(v)):\n    m = i\n    for j in range(i + 1, len(v)):\n        if v[j] < v[m]:\n            m = j\n    v[i], v[m] = v[m], v[i]\nprint(\" \".join(map(str, v)))",
  "partes": [
   "v = list(map(int, input().split()))\nfor i in range(len(v)):\n    m = i\n    for j in range(i + 1, len(v)):\n        if v[j] < ",
   "v[m]",
   ":\n            m = j\n    v[i], v[m] = ",
   "v[m], v[i]",
   "\nprint(\" \".join(map(str, v)))"
  ]
 },
 {
  "id": "ava53",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Quick sort",
  "enunciado": "Ordene com quick sort (pivô = primeiro elemento, recursivo).",
  "entrada": "3 6 1 8 2 9 2",
  "saida": "1 2 2 3 6 8 9",
  "testes": 1,
  "dica": "menores + [pivô] + maiores, ordenando as duas partes recursivamente.",
  "solucao": "def quick(v):\n    if len(v) <= 1:\n        return v\n    p = v[0]\n    menores = [x for x in v[1:] if x <= p]\n    maiores = [x for x in v[1:] if x > p]\n    return quick(menores) + [p] + quick(maiores)\n\nprint(\" \".join(map(str, quick(list(map(int, input().split()))))))",
  "partes": [
   "def quick(v):\n    if len(v) <= 1:\n        return v\n    p = v[0]\n    menores = [x for x in v[1:] if x ",
   "<=",
   " p]\n    maiores = [x for x in v[1:] if x > p]\n    return quick(menores) + [p] + ",
   "quick(maiores)",
   "\n\nprint(\" \".join(map(str, quick(list(map(int, input().split()))))))"
  ]
 },
 {
  "id": "ava54",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Counting sort",
  "enunciado": "Leia notas de 0 a 100 e ordene-as com counting sort (sem comparar elementos).",
  "entrada": "50 10 100 10 0",
  "saida": "0 10 10 50 100",
  "testes": 1,
  "dica": "Conte quantas vezes cada valor aparece e reescreva na ordem.",
  "solucao": "cont = [0] * 101\nfor x in map(int, input().split()):\n    cont[x] += 1\nr = []\nfor valor in range(101):\n    r += [str(valor)] * cont[valor]\nprint(\" \".join(r))",
  "partes": [
   "cont = [0] * 101\nfor x in map(int, input().split()):\n    cont[x] += 1\nr = []\nfor valor in range(101):\n    r += [str(valor)] * ",
   "cont[valor]",
   "\nprint(\" \".join(r))"
  ]
 },
 {
  "id": "ava55",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Troco mínimo (programação dinâmica)",
  "enunciado": "Leia as moedas disponíveis e um valor; mostre o menor número de moedas para formar o valor, ou -1.",
  "entrada": "1 5 10 25\n63",
  "saida": "6",
  "testes": 3,
  "dica": "melhor[v] = 1 + min(melhor[v - moeda]) sobre as moedas que cabem.",
  "solucao": "moedas = list(map(int, input().split()))\nalvo = int(input())\nINF = float(\"inf\")\nmelhor = [0] + [INF] * alvo\nfor v in range(1, alvo + 1):\n    for m in moedas:\n        if m <= v:\n            melhor[v] = min(melhor[v], melhor[v - m] + 1)\nprint(melhor[alvo] if melhor[alvo] != INF else -1)",
  "partes": [
   "moedas = list(map(int, input().split()))\nalvo = int(input())\nINF = float(\"inf\")\nmelhor = [0] + [INF] * alvo\nfor v in range(1, alvo + 1):\n    for m in moedas:\n        if m <= v:\n            melhor[v] = min(melhor[v], ",
   "melhor[v - m] + 1",
   ")\nprint(melhor[alvo] if melhor[alvo] ",
   "!= INF",
   " else -1)"
  ]
 },
 {
  "id": "ava56",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Maior subsequência comum",
  "enunciado": "Leia duas palavras e mostre o tamanho da maior subsequência comum (LCS).",
  "entrada": "abcde\nace",
  "saida": "3",
  "testes": 2,
  "dica": "Tabela t[i][j]: letras iguais → t[i-1][j-1] + 1; senão o maior entre cima e esquerda.",
  "solucao": "a, b = input(), input()\nt = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\nfor i in range(1, len(a) + 1):\n    for j in range(1, len(b) + 1):\n        if a[i - 1] == b[j - 1]:\n            t[i][j] = t[i - 1][j - 1] + 1\n        else:\n            t[i][j] = max(t[i - 1][j], t[i][j - 1])\nprint(t[len(a)][len(b)])",
  "partes": [
   "a, b = input(), input()\nt = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\nfor i in range(1, len(a) + 1):\n    for j in range(1, len(b) + 1):\n        if a[i - 1] == b[j - 1]:\n            t[i][j] = ",
   "t[i - 1][j - 1] + 1",
   "\n        else:\n            t[i][j] = ",
   "max(t[i - 1][j], t[i][j - 1])",
   "\nprint(t[len(a)][len(b)])"
  ]
 },
 {
  "id": "ava57",
  "nivel": "Avançado",
  "tema": "Algoritmos",
  "titulo": "Escada (1 ou 2 degraus)",
  "enunciado": "Leia N e mostre de quantas formas dá para subir N degraus de 1 em 1 ou de 2 em 2.",
  "entrada": "3",
  "saida": "3",
  "testes": 3,
  "dica": "formas(n) = formas(n - 1) + formas(n - 2): é Fibonacci.",
  "solucao": "n = int(input())\na, b = 1, 1\nfor _ in range(n - 1):\n    a, b = b, a + b\nprint(b)",
  "partes": [
   "n = int(input())\na, b = 1, 1\nfor _ in range(n - 1):\n    a, b = ",
   "b, a + b",
   "\nprint(",
   "b",
   ")"
  ]
 },
 {
  "id": "ava58",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Fila circular de Josefo",
  "enunciado": "N pessoas em roda; elimina-se toda K-ésima. Mostre quem sobra (numeradas de 1 a N).",
  "entrada": "7\n3",
  "saida": "4",
  "testes": 3,
  "dica": "Uma lista e um índice que avança (i + k - 1) % tamanho.",
  "solucao": "n = int(input())\nk = int(input())\nroda = list(range(1, n + 1))\ni = 0\nwhile len(roda) > 1:\n    i = (i + k - 1) % len(roda)\n    roda.pop(i)\nprint(roda[0])",
  "partes": [
   "n = int(input())\nk = int(input())\nroda = list(range(1, n + 1))\ni = 0\nwhile len(roda) > 1:\n    i = (i + k - 1) % ",
   "len(roda)",
   "\n    roda.",
   "pop(i)",
   "\nprint(roda[0])"
  ]
 },
 {
  "id": "ava59",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Estacionamento",
  "enunciado": "Leia entradas e saídas `HH:MM HH:MM` (uma por veículo) até `fim`. Cobre R$ 8 pela primeira hora e R$ 3 por hora adicional (hora começada conta inteira). Mostre o total arrecadado com 2 casas.",
  "entrada": "08:00 09:00\n08:00 09:01\n10:00 12:30\nfim",
  "saida": "33.00",
  "testes": 1,
  "dica": "Minutos = saída - entrada; horas = teto(minutos / 60), com mínimo 1.",
  "solucao": "import math\n\ndef minutos(h):\n    hh, mm = map(int, h.split(\":\"))\n    return hh * 60 + mm\n\ntotal = 0\nwhile (linha := input()) != \"fim\":\n    e, s = linha.split()\n    horas = max(1, math.ceil((minutos(s) - minutos(e)) / 60))\n    total += 8 + 3 * (horas - 1)\nprint(f\"{total:.2f}\")",
  "partes": [
   "import math\n\ndef minutos(h):\n    hh, mm = map(int, h.split(\":\"))\n    return hh * 60 + mm\n\ntotal = 0\nwhile (linha := input()) != \"fim\":\n    e, s = linha.split()\n    horas = max(1, ",
   "math.ceil((minutos(s) - minutos(e)) / 60)",
   ")\n    total += 8 + 3 * ",
   "(horas - 1)",
   "\nprint(f\"{total:.2f}\")"
  ]
 },
 {
  "id": "ava60",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Batalha naval (tiros)",
  "enunciado": "Leia o tabuleiro 4 × 4 (`N` navio, `.` água) e depois tiros `linha coluna` até `fim`. Mostre `acertou` ou `agua` a cada tiro e, no fim, quantos navios restam.",
  "entrada": "N...\n.N..\n....\n...N\n0 0\n2 2\n3 3\nfim",
  "saida": "acertou\nagua\nacertou\n1",
  "testes": 1,
  "dica": "Ao acertar, troque a casa para outro símbolo para não contar duas vezes.",
  "solucao": "g = [list(input()) for _ in range(4)]\nwhile (t := input()) != \"fim\":\n    i, j = map(int, t.split())\n    if g[i][j] == \"N\":\n        print(\"acertou\")\n        g[i][j] = \"X\"\n    else:\n        print(\"agua\")\nprint(sum(linha.count(\"N\") for linha in g))",
  "partes": [
   "g = [list(input()) for _ in range(4)]\nwhile (t := input()) != \"fim\":\n    i, j = map(int, t.split())\n    if g[i][j] == ",
   "\"N\"",
   ":\n        print(\"acertou\")\n        g[i][j] = \"X\"\n    else:\n        print(\"agua\")\nprint(sum(linha.",
   "count(\"N\")",
   " for linha in g))"
  ]
 },
 {
  "id": "ava61",
  "nivel": "Avançado",
  "tema": "Simulações",
  "titulo": "Saldo com extrato",
  "enunciado": "Leia o saldo inicial e movimentos `data valor` (negativo é saída) até `fim`. Mostre o saldo após cada movimento e o menor saldo do período, com 2 casas.",
  "entrada": "100\n01/03 -30\n02/03 50\n03/03 -150\nfim",
  "saida": "01/03 70.00\n02/03 120.00\n03/03 -30.00\nmenor: -30.00",
  "testes": 1,
  "dica": "Guarde o saldo atual e o menor saldo visto.",
  "solucao": "saldo = float(input())\nmenor = saldo\nwhile (linha := input()) != \"fim\":\n    data, valor = linha.split()\n    saldo += float(valor)\n    menor = min(menor, saldo)\n    print(f\"{data} {saldo:.2f}\")\nprint(f\"menor: {menor:.2f}\")",
  "partes": [
   "saldo = float(input())\nmenor = saldo\nwhile (linha := input()) != \"fim\":\n    data, valor = linha.split()\n    saldo ",
   "+= float(valor)",
   "\n    menor = ",
   "min(menor, saldo)",
   "\n    print(f\"{data} {saldo:.2f}\")\nprint(f\"menor: {menor:.2f}\")"
  ]
 },
 {
  "id": "ava62",
  "nivel": "Avançado",
  "tema": "Classes",
  "titulo": "Ponto e distância",
  "enunciado": "Crie a classe `Ponto(x, y)` com o método `distancia(outro)`. Leia dois pontos `x y` e mostre a distância com 2 casas.",
  "entrada": "0 0\n3 4",
  "saida": "5.00",
  "testes": 2,
  "dica": "Use math.hypot(dx, dy).",
  "solucao": "import math\n\nclass Ponto:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def distancia(self, outro):\n        return math.hypot(self.x - outro.x, self.y - outro.y)\n\na = Ponto(*map(float, input().split()))\nb = Ponto(*map(float, input().split()))\nprint(f\"{a.distancia(b):.2f}\")",
  "partes": [
   "import math\n\nclass Ponto:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def distancia(self, outro):\n        return math.hypot(self.x - outro.x, ",
   "self.y - outro.y",
   ")\n\na = Ponto(*map(float, input().split()))\nb = Ponto(*map(float, input().split()))\nprint(f\"{",
   "a.distancia(b)",
   ":.2f}\")"
  ]
 },
 {
  "id": "ava63",
  "nivel": "Avançado",
  "tema": "Classes",
  "titulo": "Fila com prioridade simples",
  "enunciado": "Crie a classe `Atendimento` com `chegar(nome, prioridade)` e `proximo()` (prioridade maior primeiro; empate: quem chegou antes). Leia comandos `chega nome p`, `proximo` e `fim`.",
  "entrada": "chega ana 1\nchega bia 3\nchega caio 3\nproximo\nproximo\nproximo\nproximo\nfim",
  "saida": "bia\ncaio\nana\nninguem",
  "testes": 1,
  "dica": "Guarde (−prioridade, ordem de chegada, nome) e pegue o menor.",
  "solucao": "class Atendimento:\n    def __init__(self):\n        self.fila = []\n        self.ordem = 0\n\n    def chegar(self, nome, p):\n        self.ordem += 1\n        self.fila.append((-p, self.ordem, nome))\n\n    def proximo(self):\n        if not self.fila:\n            return \"ninguem\"\n        item = min(self.fila)\n        self.fila.remove(item)\n        return item[2]\n\na = Atendimento()\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"chega\"):\n        _, nome, p = cmd.split()\n        a.chegar(nome, int(p))\n    else:\n        print(a.proximo())",
  "partes": [
   "class Atendimento:\n    def __init__(self):\n        self.fila = []\n        self.ordem = 0\n\n    def chegar(self, nome, p):\n        self.ordem += 1\n        self.fila.append((",
   "-p",
   ", self.ordem, nome))\n\n    def proximo(self):\n        if not self.fila:\n            return \"ninguem\"\n        item = min(self.fila)\n        self.fila.",
   "remove(item)",
   "\n        return item[2]\n\na = Atendimento()\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"chega\"):\n        _, nome, p = cmd.split()\n        a.chegar(nome, int(p))\n    else:\n        print(a.proximo())"
  ]
 },
 {
  "id": "ava64",
  "nivel": "Avançado",
  "tema": "Classes",
  "titulo": "Contador de instâncias",
  "enunciado": "Crie a classe `Produto` que conta quantos produtos foram criados num atributo de classe. Leia N nomes e mostre `total: N` e o último criado.",
  "entrada": "3\narroz\nfeijao\nmilho",
  "saida": "total: 3\nmilho",
  "testes": 1,
  "dica": "Atributo da classe (Produto.total), não de cada objeto.",
  "solucao": "class Produto:\n    total = 0\n\n    def __init__(self, nome):\n        self.nome = nome\n        Produto.total += 1\n\nultimo = None\nfor _ in range(int(input())):\n    ultimo = Produto(input())\nprint(f\"total: {Produto.total}\")\nprint(ultimo.nome)",
  "partes": [
   "class Produto:\n    total = 0\n\n    def __init__(self, nome):\n        self.nome = nome\n        ",
   "Produto.total += 1",
   "\n\nultimo = None\nfor _ in range(int(input())):\n    ultimo = Produto(input())\nprint(f\"total: {",
   "Produto.total",
   "}\")\nprint(ultimo.nome)"
  ]
 },
 {
  "id": "ava65",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Duas strings rotacionadas",
  "enunciado": "Diga `sim` se a segunda palavra for uma rotação da primeira (ex.: `waterbottle` e `erbottlewat`), senão `nao`.",
  "entrada": "waterbottle\nerbottlewat",
  "saida": "sim",
  "testes": 2,
  "dica": "b é rotação de a se tiver o mesmo tamanho e estiver dentro de a + a.",
  "solucao": "a = input()\nb = input()\nprint(\"sim\" if len(a) == len(b) and b in a + a else \"nao\")",
  "partes": [
   "a = input()\nb = input()\nprint(\"sim\" if len(a) == len(b) and b in ",
   "a + a",
   " else \"nao\")"
  ]
 },
 {
  "id": "ava66",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Escadinha de produtos",
  "enunciado": "Leia uma lista e mostre, para cada posição, o produto de todos os outros elementos (sem usar divisão).",
  "entrada": "1 2 3 4",
  "saida": "24 12 8 6",
  "testes": 2,
  "dica": "Produto à esquerda × produto à direita de cada posição.",
  "solucao": "v = list(map(int, input().split()))\nn = len(v)\nesq = [1] * n\nfor i in range(1, n):\n    esq[i] = esq[i - 1] * v[i - 1]\ndir_ = 1\nr = [0] * n\nfor i in range(n - 1, -1, -1):\n    r[i] = esq[i] * dir_\n    dir_ *= v[i]\nprint(\" \".join(map(str, r)))",
  "partes": [
   "v = list(map(int, input().split()))\nn = len(v)\nesq = [1] * n\nfor i in range(1, n):\n    esq[i] = esq[i - 1] * ",
   "v[i - 1]",
   "\ndir_ = 1\nr = [0] * n\nfor i in range(n - 1, -1, -1):\n    r[i] = esq[i] * dir_\n    dir_ ",
   "*= v[i]",
   "\nprint(\" \".join(map(str, r)))"
  ]
 },
 {
  "id": "ava67",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Elemento majoritário",
  "enunciado": "Leia uma lista em que um valor aparece mais da metade das vezes e mostre esse valor (algoritmo de votação de Boyer-Moore).",
  "entrada": "3 3 4 2 3 3 3",
  "saida": "3",
  "testes": 2,
  "dica": "Um candidato e um contador: igual soma, diferente subtrai; ao zerar, troque o candidato.",
  "solucao": "cand, cont = None, 0\nfor x in input().split():\n    if cont == 0:\n        cand = x\n    cont += 1 if x == cand else -1\nprint(cand)",
  "partes": [
   "cand, cont = None, 0\nfor x in input().split():\n    if cont == 0:\n        cand = ",
   "x",
   "\n    cont += 1 if x == cand else ",
   "-1",
   "\nprint(cand)"
  ]
 },
 {
  "id": "ava68",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Chuva presa",
  "enunciado": "Leia as alturas das barras e mostre quanta água fica presa entre elas.",
  "entrada": "0 1 0 2 1 0 1 3 2 1 2 1",
  "saida": "6",
  "testes": 2,
  "dica": "A água sobre cada barra = min(maior à esquerda, maior à direita) − altura.",
  "solucao": "h = list(map(int, input().split()))\nn = len(h)\nesq = [0] * n\ndir_ = [0] * n\nfor i in range(n):\n    esq[i] = max(h[i], esq[i - 1] if i else 0)\nfor i in range(n - 1, -1, -1):\n    dir_[i] = max(h[i], dir_[i + 1] if i < n - 1 else 0)\nprint(sum(min(esq[i], dir_[i]) - h[i] for i in range(n)))",
  "partes": [
   "h = list(map(int, input().split()))\nn = len(h)\nesq = [0] * n\ndir_ = [0] * n\nfor i in range(n):\n    esq[i] = max(h[i], esq[i - 1] if i else 0)\nfor i in range(n - 1, -1, -1):\n    dir_[i] = max(h[i], dir_[i + 1] if i < n - 1 else 0)\nprint(sum(",
   "min(esq[i], dir_[i]) - h[i]",
   " for i in range(",
   "n",
   ")))"
  ]
 },
 {
  "id": "ava69",
  "nivel": "Avançado",
  "tema": "Entrevista",
  "titulo": "Validar Sudoku (linha, coluna e bloco)",
  "enunciado": "Leia um Sudoku 9 × 9 completo (dígitos sem espaço, uma linha por linha) e diga `valido` ou `invalido`.",
  "entrada": "534678912\n672195348\n198342567\n859761423\n426853791\n713924856\n961537284\n287419635\n345286179",
  "saida": "valido",
  "testes": 2,
  "dica": "Cada linha, coluna e bloco 3 × 3 precisa ter o conjunto {1..9}.",
  "solucao": "g = [input() for _ in range(9)]\nalvo = set(\"123456789\")\nlinhas = all(set(l) == alvo for l in g)\ncolunas = all(set(g[i][j] for i in range(9)) == alvo for j in range(9))\nblocos = all(set(g[i][j] for i in range(bi, bi + 3) for j in range(bj, bj + 3)) == alvo\n             for bi in range(0, 9, 3) for bj in range(0, 9, 3))\nprint(\"valido\" if linhas and colunas and blocos else \"invalido\")",
  "partes": [
   "g = [input() for _ in range(9)]\nalvo = set(\"123456789\")\nlinhas = all(set(l) == alvo for l in g)\ncolunas = all(set(g[i][j] for i in range(9)) == alvo for j in range(9))\nblocos = all(set(g[i][j] for i in range(bi, bi + 3) for j in range(bj, bj + 3)) == alvo\n             for bi in range(0, 9, ",
   "3",
   ") for bj in range(0, 9, 3))\nprint(\"valido\" if linhas and colunas and ",
   "blocos",
   " else \"invalido\")"
  ]
 },
 {
  "id": "pro01",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Dois ponteiros: par com soma",
  "enunciado": "Leia uma lista **ordenada** e um alvo; mostre os dois valores que somam o alvo (o primeiro par encontrado com dois ponteiros) ou `nenhum`. Faça em O(n).",
  "entrada": "1 2 4 7 11 15\n15",
  "saida": "4 11",
  "testes": 2,
  "dica": "Um ponteiro no começo, outro no fim: soma pequena avança o da esquerda; grande recua o da direita.",
  "solucao": "v = list(map(int, input().split()))\nalvo = int(input())\ni, j = 0, len(v) - 1\nwhile i < j:\n    s = v[i] + v[j]\n    if s == alvo:\n        print(v[i], v[j])\n        break\n    if s < alvo:\n        i += 1\n    else:\n        j -= 1\nelse:\n    print(\"nenhum\")",
  "partes": [
   "v = list(map(int, input().split()))\nalvo = int(input())\ni, j = 0, len(v) - 1\nwhile i < j:\n    s = v[i] + v[j]\n    if s == alvo:\n        print(v[i], v[j])\n        break\n    if s < alvo:\n        ",
   "i += 1",
   "\n    else:\n        ",
   "j -= 1",
   "\nelse:\n    print(\"nenhum\")"
  ]
 },
 {
  "id": "pro02",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Dois ponteiros: remover duplicados no lugar",
  "enunciado": "Leia uma lista ordenada e remova os duplicados **no lugar** (sem lista nova); mostre a quantidade de únicos e os valores.",
  "entrada": "1 1 2 3 3 3 4",
  "saida": "4\n1 2 3 4",
  "testes": 2,
  "dica": "Um ponteiro de escrita k; só escreva quando v[i] for diferente de v[k - 1].",
  "solucao": "v = list(map(int, input().split()))\nk = 1\nfor i in range(1, len(v)):\n    if v[i] != v[k - 1]:\n        v[k] = v[i]\n        k += 1\nprint(k)\nprint(\" \".join(map(str, v[:k])))",
  "partes": [
   "v = list(map(int, input().split()))\nk = 1\nfor i in range(1, len(v)):\n    if v[i] != v[",
   "k - 1",
   "]:\n        v[k] = v[i]\n        ",
   "k += 1",
   "\nprint(k)\nprint(\" \".join(map(str, v[:k])))"
  ]
 },
 {
  "id": "pro03",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Janela deslizante: maior soma de K seguidos",
  "enunciado": "Leia uma lista e K; mostre a maior soma de K elementos consecutivos em O(n).",
  "entrada": "2 1 5 1 3 2\n3",
  "saida": "9",
  "testes": 2,
  "dica": "Some a primeira janela; a cada passo, some o que entra e subtraia o que sai.",
  "solucao": "v = list(map(int, input().split()))\nk = int(input())\njanela = sum(v[:k])\nmelhor = janela\nfor i in range(k, len(v)):\n    janela += v[i] - v[i - k]\n    melhor = max(melhor, janela)\nprint(melhor)",
  "partes": [
   "v = list(map(int, input().split()))\nk = int(input())\njanela = sum(v[:k])\nmelhor = janela\nfor i in range(k, len(v)):\n    janela += v[i] - ",
   "v[i - k]",
   "\n    melhor = ",
   "max(melhor, janela)",
   "\nprint(melhor)"
  ]
 },
 {
  "id": "pro04",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Janela deslizante: menor trecho com soma ≥ S",
  "enunciado": "Leia uma lista de positivos e S; mostre o tamanho do menor trecho contínuo com soma ≥ S, ou 0.",
  "entrada": "2 3 1 2 4 3\n7",
  "saida": "2",
  "testes": 2,
  "dica": "Aumente a janela pela direita; enquanto a soma ≥ S, registre o tamanho e encolha pela esquerda.",
  "solucao": "v = list(map(int, input().split()))\ns = int(input())\ninicio = soma = 0\nmelhor = float(\"inf\")\nfor fim, x in enumerate(v):\n    soma += x\n    while soma >= s:\n        melhor = min(melhor, fim - inicio + 1)\n        soma -= v[inicio]\n        inicio += 1\nprint(0 if melhor == float(\"inf\") else melhor)",
  "partes": [
   "v = list(map(int, input().split()))\ns = int(input())\ninicio = soma = 0\nmelhor = float(\"inf\")\nfor fim, x in enumerate(v):\n    soma += x\n    while soma >= s:\n        melhor = min(melhor, ",
   "fim - inicio + 1",
   ")\n        soma -= v[inicio]\n        ",
   "inicio += 1",
   "\nprint(0 if melhor == float(\"inf\") else melhor)"
  ]
 },
 {
  "id": "pro05",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Somas de prefixo: consultas de intervalo",
  "enunciado": "Leia uma lista, depois Q e Q consultas `i j` (índices de 0, inclusive). Responda a soma de v[i..j] de cada consulta em O(1).",
  "entrada": "3 1 4 1 5 9\n3\n0 2\n2 5\n4 4",
  "saida": "8\n19\n5",
  "testes": 1,
  "dica": "pref[k] = soma dos k primeiros; a soma de i a j é pref[j + 1] − pref[i].",
  "solucao": "v = list(map(int, input().split()))\npref = [0]\nfor x in v:\n    pref.append(pref[-1] + x)\nfor _ in range(int(input())):\n    i, j = map(int, input().split())\n    print(pref[j + 1] - pref[i])",
  "partes": [
   "v = list(map(int, input().split()))\npref = [0]\nfor x in v:\n    pref.append(",
   "pref[-1] + x",
   ")\nfor _ in range(int(input())):\n    i, j = map(int, input().split())\n    print(pref[",
   "j + 1",
   "] - pref[i])"
  ]
 },
 {
  "id": "pro06",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Subarrays com soma K",
  "enunciado": "Leia uma lista de inteiros (pode ter negativos) e K; mostre quantos trechos contínuos somam K, em O(n).",
  "entrada": "1 1 1\n2",
  "saida": "2",
  "testes": 3,
  "dica": "Guarde num dicionário quantas vezes cada soma de prefixo apareceu; procure prefixo − K.",
  "solucao": "v = list(map(int, input().split()))\nk = int(input())\nvistos = {0: 1}\nprefixo = total = 0\nfor x in v:\n    prefixo += x\n    total += vistos.get(prefixo - k, 0)\n    vistos[prefixo] = vistos.get(prefixo, 0) + 1\nprint(total)",
  "partes": [
   "v = list(map(int, input().split()))\nk = int(input())\nvistos = {0: 1}\nprefixo = total = 0\nfor x in v:\n    prefixo += x\n    total += vistos.get(",
   "prefixo - k",
   ", 0)\n    vistos[prefixo] = ",
   "vistos.get(prefixo, 0) + 1",
   "\nprint(total)"
  ]
 },
 {
  "id": "pro07",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Maior sequência de consecutivos",
  "enunciado": "Leia uma lista desordenada e mostre o tamanho da maior sequência de inteiros consecutivos (ex.: 100 4 200 1 3 2 → 4), em O(n).",
  "entrada": "100 4 200 1 3 2",
  "saida": "4",
  "testes": 3,
  "dica": "Use um conjunto; só comece a contar a partir de x se x − 1 não estiver nele.",
  "solucao": "s = set(map(int, input().split()))\nmelhor = 0\nfor x in s:\n    if x - 1 not in s:\n        y = x\n        while y + 1 in s:\n            y += 1\n        melhor = max(melhor, y - x + 1)\nprint(melhor)",
  "partes": [
   "s = set(map(int, input().split()))\nmelhor = 0\nfor x in s:\n    if ",
   "x - 1",
   " not in s:\n        y = x\n        while ",
   "y + 1",
   " in s:\n            y += 1\n        melhor = max(melhor, y - x + 1)\nprint(melhor)"
  ]
 },
 {
  "id": "pro08",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Contagem de pares com diferença K",
  "enunciado": "Leia uma lista de inteiros distintos e K > 0; mostre quantos pares (a, b) têm b − a = K.",
  "entrada": "1 5 3 4 2\n2",
  "saida": "3",
  "testes": 2,
  "dica": "Com um conjunto, para cada a verifique se a + K existe.",
  "solucao": "s = set(map(int, input().split()))\nk = int(input())\nprint(sum(1 for a in s if a + k in s))",
  "partes": [
   "s = set(map(int, input().split()))\nk = int(input())\nprint(sum(1 for a in s if ",
   "a + k",
   " in ",
   "s",
   "))"
  ]
 },
 {
  "id": "pro09",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Três números que somam zero",
  "enunciado": "Leia uma lista e mostre quantas trincas **distintas** de valores somam 0 (ex.: -1 0 1 e -1 -1 2).",
  "entrada": "-1 0 1 2 -1 -4",
  "saida": "2",
  "testes": 3,
  "dica": "Ordene; fixe o primeiro e use dois ponteiros no resto, pulando repetidos.",
  "solucao": "v = sorted(map(int, input().split()))\ntrincas = set()\nfor i in range(len(v) - 2):\n    lo, hi = i + 1, len(v) - 1\n    while lo < hi:\n        s = v[i] + v[lo] + v[hi]\n        if s == 0:\n            trincas.add((v[i], v[lo], v[hi]))\n            lo += 1; hi -= 1\n        elif s < 0:\n            lo += 1\n        else:\n            hi -= 1\nprint(len(trincas))",
  "partes": [
   "v = sorted(map(int, input().split()))\ntrincas = set()\nfor i in range(len(v) - 2):\n    lo, hi = i + 1, len(v) - 1\n    while lo < hi:\n        s = v[i] + v[lo] + v[hi]\n        if s == 0:\n            trincas.add((v[i], v[lo], v[hi]))\n            lo += 1; hi -= 1\n        elif s < 0:\n            ",
   "lo += 1",
   "\n        else:\n            ",
   "hi -= 1",
   "\nprint(len(trincas))"
  ]
 },
 {
  "id": "pro10",
  "nivel": "Profissional",
  "tema": "Técnicas",
  "titulo": "Anagrama dentro do texto",
  "enunciado": "Leia um texto e um padrão; mostre as posições iniciais onde aparece algum anagrama do padrão (janela deslizante com contagem).",
  "entrada": "cbaebabacd\nabc",
  "saida": "0 6",
  "testes": 2,
  "dica": "Compare a contagem de letras da janela com a do padrão, atualizando a janela a cada passo.",
  "solucao": "from collections import Counter\ntexto, p = input(), input()\nalvo = Counter(p)\njanela = Counter(texto[:len(p)])\nr = []\nfor i in range(len(texto) - len(p) + 1):\n    if i > 0:\n        janela[texto[i - 1]] -= 1\n        janela[texto[i + len(p) - 1]] += 1\n    if +janela == alvo:\n        r.append(str(i))\nprint(\" \".join(r))",
  "partes": [
   "from collections import Counter\ntexto, p = input(), input()\nalvo = Counter(p)\njanela = Counter(texto[:len(p)])\nr = []\nfor i in range(len(texto) - len(p) + 1):\n    if i > 0:\n        janela[texto[i - 1]] -= 1\n        janela[",
   "texto[i + len(p) - 1]",
   "] += 1\n    if ",
   "+janela == alvo",
   ":\n        r.append(str(i))\nprint(\" \".join(r))"
  ]
 },
 {
  "id": "pro11",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "Próximo maior (pilha monotônica)",
  "enunciado": "Leia uma lista e mostre, para cada elemento, o próximo elemento maior à direita (ou -1), em O(n).",
  "entrada": "4 5 2 25",
  "saida": "5 25 25 -1",
  "testes": 2,
  "dica": "Pilha com os índices que ainda esperam resposta; ao chegar um valor maior, ele responde quem está no topo.",
  "solucao": "v = list(map(int, input().split()))\nr = [-1] * len(v)\npilha = []\nfor i, x in enumerate(v):\n    while pilha and v[pilha[-1]] < x:\n        r[pilha.pop()] = x\n    pilha.append(i)\nprint(\" \".join(map(str, r)))",
  "partes": [
   "v = list(map(int, input().split()))\nr = [-1] * len(v)\npilha = []\nfor i, x in enumerate(v):\n    while pilha and v[pilha[-1]] < x:\n        r[",
   "pilha.pop()",
   "] = x\n    pilha.",
   "append(i)",
   "\nprint(\" \".join(map(str, r)))"
  ]
 },
 {
  "id": "pro12",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "Temperaturas: dias até esquentar",
  "enunciado": "Leia temperaturas diárias e mostre, para cada dia, quantos dias até uma temperatura maior (0 se não houver).",
  "entrada": "73 74 75 71 69 72 76 73",
  "saida": "1 1 4 2 1 1 0 0",
  "testes": 1,
  "dica": "A mesma pilha monotônica, guardando a distância i − topo.",
  "solucao": "t = list(map(int, input().split()))\nr = [0] * len(t)\npilha = []\nfor i, x in enumerate(t):\n    while pilha and t[pilha[-1]] < x:\n        j = pilha.pop()\n        r[j] = i - j\n    pilha.append(i)\nprint(\" \".join(map(str, r)))",
  "partes": [
   "t = list(map(int, input().split()))\nr = [0] * len(t)\npilha = []\nfor i, x in enumerate(t):\n    while pilha and t[pilha[-1]] < x:\n        j = pilha.pop()\n        r[j] = ",
   "i - j",
   "\n    pilha.append(",
   "i",
   ")\nprint(\" \".join(map(str, r)))"
  ]
 },
 {
  "id": "pro13",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "K maiores com heap",
  "enunciado": "Leia uma lista e K; mostre os K maiores valores em ordem decrescente usando heapq (O(n log K)).",
  "entrada": "3 1 5 12 2 11\n3",
  "saida": "12 11 5",
  "testes": 2,
  "dica": "Mantenha um heap mínimo de tamanho K; heapq.nlargest também resolve.",
  "solucao": "import heapq\nv = list(map(int, input().split()))\nk = int(input())\nheap = []\nfor x in v:\n    heapq.heappush(heap, x)\n    if len(heap) > k:\n        heapq.heappop(heap)\nprint(\" \".join(map(str, sorted(heap, reverse=True))))",
  "partes": [
   "import heapq\nv = list(map(int, input().split()))\nk = int(input())\nheap = []\nfor x in v:\n    heapq.heappush(heap, x)\n    if len(heap) > k:\n        heapq.",
   "heappop(heap)",
   "\nprint(\" \".join(map(str, ",
   "sorted(heap, reverse=True)",
   ")))"
  ]
 },
 {
  "id": "pro14",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "Mediana em fluxo",
  "enunciado": "Leia números um a um (numa linha) e mostre a mediana depois de cada um, com 1 casa (dois heaps).",
  "entrada": "5 15 1 3",
  "saida": "5.0 10.0 5.0 4.0",
  "testes": 1,
  "dica": "Heap máximo para a metade de baixo (valores negados) e heap mínimo para a de cima, balanceados.",
  "solucao": "import heapq\nbaixo, cima = [], []\nr = []\nfor x in map(int, input().split()):\n    heapq.heappush(baixo, -x)\n    heapq.heappush(cima, -heapq.heappop(baixo))\n    if len(cima) > len(baixo):\n        heapq.heappush(baixo, -heapq.heappop(cima))\n    m = -baixo[0] if len(baixo) > len(cima) else (-baixo[0] + cima[0]) / 2\n    r.append(f\"{m:.1f}\")\nprint(\" \".join(r))",
  "partes": [
   "import heapq\nbaixo, cima = [], []\nr = []\nfor x in map(int, input().split()):\n    heapq.heappush(baixo, -x)\n    heapq.heappush(cima, ",
   "-heapq.heappop(baixo)",
   ")\n    if len(cima) > len(baixo):\n        heapq.heappush(baixo, -heapq.heappop(cima))\n    m = -baixo[0] if len(baixo) > len(cima) else ",
   "(-baixo[0] + cima[0]) / 2",
   "\n    r.append(f\"{m:.1f}\")\nprint(\" \".join(r))"
  ]
 },
 {
  "id": "pro15",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "Máximo de cada janela (deque)",
  "enunciado": "Leia uma lista e K; mostre o máximo de cada janela de K elementos em O(n).",
  "entrada": "1 3 -1 -3 5 3 6 7\n3",
  "saida": "3 3 5 5 6 7",
  "testes": 1,
  "dica": "Deque de índices em ordem decrescente de valor; tire do fim os menores e do início os que saíram da janela.",
  "solucao": "from collections import deque\nv = list(map(int, input().split()))\nk = int(input())\ndq, r = deque(), []\nfor i, x in enumerate(v):\n    while dq and v[dq[-1]] <= x:\n        dq.pop()\n    dq.append(i)\n    if dq[0] <= i - k:\n        dq.popleft()\n    if i >= k - 1:\n        r.append(v[dq[0]])\nprint(\" \".join(map(str, r)))",
  "partes": [
   "from collections import deque\nv = list(map(int, input().split()))\nk = int(input())\ndq, r = deque(), []\nfor i, x in enumerate(v):\n    while dq and v[dq[-1]] <= x:\n        dq.",
   "pop()",
   "\n    dq.append(i)\n    if dq[0] <= i - k:\n        dq.",
   "popleft()",
   "\n    if i >= k - 1:\n        r.append(v[dq[0]])\nprint(\" \".join(map(str, r)))"
  ]
 },
 {
  "id": "pro16",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "Cache LRU",
  "enunciado": "Implemente um cache LRU de capacidade C com OrderedDict. Comandos: `put k v`, `get k` (mostra o valor ou -1) e `fim`.",
  "entrada": "2\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nput 4 4\nget 1\nget 3\nget 4\nfim",
  "saida": "1\n-1\n-1\n3\n4",
  "testes": 1,
  "dica": "move_to_end ao usar; popitem(last=False) remove o menos usado quando passar da capacidade.",
  "solucao": "from collections import OrderedDict\ncap = int(input())\ncache = OrderedDict()\nwhile (cmd := input()) != \"fim\":\n    p = cmd.split()\n    if p[0] == \"get\":\n        if p[1] in cache:\n            cache.move_to_end(p[1])\n            print(cache[p[1]])\n        else:\n            print(-1)\n    else:\n        cache[p[1]] = p[2]\n        cache.move_to_end(p[1])\n        if len(cache) > cap:\n            cache.popitem(last=False)",
  "partes": [
   "from collections import OrderedDict\ncap = int(input())\ncache = OrderedDict()\nwhile (cmd := input()) != \"fim\":\n    p = cmd.split()\n    if p[0] == \"get\":\n        if p[1] in cache:\n            cache.",
   "move_to_end(p[1])",
   "\n            print(cache[p[1]])\n        else:\n            print(-1)\n    else:\n        cache[p[1]] = p[2]\n        cache.move_to_end(p[1])\n        if len(cache) > cap:\n            cache.",
   "popitem(last=False)",
   ""
  ]
 },
 {
  "id": "pro17",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "Union-Find: grupos de amigos",
  "enunciado": "Leia N pessoas (0..N-1), M amizades `a b`; mostre quantos grupos existem.",
  "entrada": "5\n3\n0 1\n1 2\n3 4",
  "saida": "2",
  "testes": 2,
  "dica": "Cada pessoa aponta para um representante; unir é ligar os representantes. Use compressão de caminho.",
  "solucao": "n = int(input())\npai = list(range(n))\n\ndef raiz(x):\n    while pai[x] != x:\n        pai[x] = pai[pai[x]]\n        x = pai[x]\n    return x\n\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    pai[raiz(a)] = raiz(b)\nprint(len({raiz(x) for x in range(n)}))",
  "partes": [
   "n = int(input())\npai = list(range(n))\n\ndef raiz(x):\n    while pai[x] != x:\n        pai[x] = pai[pai[x]]\n        x = ",
   "pai[x]",
   "\n    return x\n\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    pai[raiz(a)] = ",
   "raiz(b)",
   "\nprint(len({raiz(x) for x in range(n)}))"
  ]
 },
 {
  "id": "pro18",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "Pilha com mínimo em O(1)",
  "enunciado": "Implemente uma pilha que responde o mínimo em O(1). Comandos: `push x`, `pop`, `min` (mostra) e `fim`.",
  "entrada": "push 5\npush 3\nmin\npush 7\nmin\npop\npop\nmin\nfim",
  "saida": "3\n3\n5",
  "testes": 1,
  "dica": "Uma segunda pilha guarda o mínimo até cada posição.",
  "solucao": "pilha, minimos = [], []\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"push\"):\n        x = int(cmd.split()[1])\n        pilha.append(x)\n        minimos.append(x if not minimos else min(x, minimos[-1]))\n    elif cmd == \"pop\":\n        pilha.pop()\n        minimos.pop()\n    else:\n        print(minimos[-1])",
  "partes": [
   "pilha, minimos = [], []\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"push\"):\n        x = int(cmd.split()[1])\n        pilha.append(x)\n        minimos.append(x if not minimos else ",
   "min(x, minimos[-1])",
   ")\n    elif cmd == \"pop\":\n        pilha.pop()\n        ",
   "minimos.pop()",
   "\n    else:\n        print(minimos[-1])"
  ]
 },
 {
  "id": "pro19",
  "nivel": "Profissional",
  "tema": "Estruturas de dados",
  "titulo": "Fila com duas pilhas",
  "enunciado": "Implemente uma fila usando só duas pilhas (listas com append/pop). Comandos: `entra x`, `sai` (mostra) e `fim`.",
  "entrada": "entra 1\nentra 2\nsai\nentra 3\nsai\nsai\nfim",
  "saida": "1\n2\n3",
  "testes": 1,
  "dica": "Empilhe na entrada; quando a saída estiver vazia, despeje a entrada nela.",
  "solucao": "entrada, saida = [], []\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"entra\"):\n        entrada.append(cmd.split()[1])\n    else:\n        if not saida:\n            while entrada:\n                saida.append(entrada.pop())\n        print(saida.pop())",
  "partes": [
   "entrada, saida = [], []\nwhile (cmd := input()) != \"fim\":\n    if cmd.startswith(\"entra\"):\n        entrada.append(cmd.split()[1])\n    else:\n        if not saida:\n            while entrada:\n                saida.append(",
   "entrada.pop()",
   ")\n        print(",
   "saida.pop()",
   ")"
  ]
 },
 {
  "id": "pro20",
  "nivel": "Profissional",
  "tema": "Grafos",
  "titulo": "Componentes conectados (DFS)",
  "enunciado": "Leia N vértices, M arestas `a b` (não direcionadas) e mostre quantos componentes conectados existem.",
  "entrada": "6\n4\n0 1\n1 2\n3 4\n4 5",
  "saida": "2",
  "testes": 2,
  "dica": "Lista de adjacência e DFS com pilha a partir de cada vértice ainda não visitado.",
  "solucao": "n = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b); adj[b].append(a)\nvisto = [False] * n\ncomp = 0\nfor s in range(n):\n    if visto[s]:\n        continue\n    comp += 1\n    pilha = [s]\n    visto[s] = True\n    while pilha:\n        u = pilha.pop()\n        for w in adj[u]:\n            if not visto[w]:\n                visto[w] = True\n                pilha.append(w)\nprint(comp)",
  "partes": [
   "n = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b); adj[b].append(a)\nvisto = [False] * n\ncomp = 0\nfor s in range(n):\n    if visto[s]:\n        continue\n    comp += 1\n    pilha = [s]\n    visto[s] = True\n    while pilha:\n        u = pilha.pop()\n        for w in adj[u]:\n            if not ",
   "visto[w]",
   ":\n                visto[w] = True\n                pilha.",
   "append(w)",
   "\nprint(comp)"
  ]
 },
 {
  "id": "pro21",
  "nivel": "Profissional",
  "tema": "Grafos",
  "titulo": "Número de ilhas",
  "enunciado": "Leia L e C e um mapa com `1` (terra) e `0` (água); mostre quantas ilhas existem (4 direções).",
  "entrada": "4 5\n11000\n11000\n00100\n00011",
  "saida": "3",
  "testes": 2,
  "dica": "A cada terra não visitada, conte uma ilha e afunde-a inteira com uma busca.",
  "solucao": "l, c = map(int, input().split())\ng = [list(input()) for _ in range(l)]\nilhas = 0\nfor i in range(l):\n    for j in range(c):\n        if g[i][j] == \"1\":\n            ilhas += 1\n            pilha = [(i, j)]\n            g[i][j] = \"0\"\n            while pilha:\n                a, b = pilha.pop()\n                for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):\n                    if 0 <= x < l and 0 <= y < c and g[x][y] == \"1\":\n                        g[x][y] = \"0\"\n                        pilha.append((x, y))\nprint(ilhas)",
  "partes": [
   "l, c = map(int, input().split())\ng = [list(input()) for _ in range(l)]\nilhas = 0\nfor i in range(l):\n    for j in range(c):\n        if g[i][j] == \"1\":\n            ilhas += 1\n            pilha = [(i, j)]\n            g[i][j] = \"0\"\n            while pilha:\n                a, b = pilha.pop()\n                for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):\n                    if 0 <= x < l and 0 <= y < c and g[x][y] == ",
   "\"1\"",
   ":\n                        g[x][y] = \"0\"\n                        pilha.append(",
   "(x, y)",
   ")\nprint(ilhas)"
  ]
 },
 {
  "id": "pro22",
  "nivel": "Profissional",
  "tema": "Grafos",
  "titulo": "Menor caminho em grafo (BFS)",
  "enunciado": "Leia N, M arestas não direcionadas e dois vértices s e t; mostre o menor número de arestas de s a t, ou -1.",
  "entrada": "5\n5\n0 1\n1 2\n2 3\n0 4\n4 3\n0 3",
  "saida": "2",
  "testes": 2,
  "dica": "BFS a partir de s guardando a distância.",
  "solucao": "from collections import deque\nn = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b); adj[b].append(a)\ns, t = map(int, input().split())\ndist = [-1] * n\ndist[s] = 0\nfila = deque([s])\nwhile fila:\n    u = fila.popleft()\n    for w in adj[u]:\n        if dist[w] == -1:\n            dist[w] = dist[u] + 1\n            fila.append(w)\nprint(dist[t])",
  "partes": [
   "from collections import deque\nn = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b); adj[b].append(a)\ns, t = map(int, input().split())\ndist = [-1] * n\ndist[s] = 0\nfila = deque([s])\nwhile fila:\n    u = fila.popleft()\n    for w in adj[u]:\n        if dist[w] == ",
   "-1",
   ":\n            dist[w] = ",
   "dist[u] + 1",
   "\n            fila.append(w)\nprint(dist[t])"
  ]
 },
 {
  "id": "pro23",
  "nivel": "Profissional",
  "tema": "Grafos",
  "titulo": "Ordem das disciplinas (ordenação topológica)",
  "enunciado": "Leia N disciplinas (0..N-1) e M pré-requisitos `a b` (a antes de b). Mostre uma ordem possível (Kahn, menor número primeiro) ou `impossivel` se houver ciclo.",
  "entrada": "4\n3\n0 1\n1 2\n0 3",
  "saida": "0 1 2 3",
  "testes": 2,
  "dica": "Conte quantos pré-requisitos cada uma tem; comece pelas de grau 0, usando um heap para pegar a menor.",
  "solucao": "import heapq\nn = int(input())\nadj = [[] for _ in range(n)]\ngrau = [0] * n\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b)\n    grau[b] += 1\nheap = [i for i in range(n) if grau[i] == 0]\nheapq.heapify(heap)\nordem = []\nwhile heap:\n    u = heapq.heappop(heap)\n    ordem.append(u)\n    for w in adj[u]:\n        grau[w] -= 1\n        if grau[w] == 0:\n            heapq.heappush(heap, w)\nprint(\" \".join(map(str, ordem)) if len(ordem) == n else \"impossivel\")",
  "partes": [
   "import heapq\nn = int(input())\nadj = [[] for _ in range(n)]\ngrau = [0] * n\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b)\n    grau[b] += 1\nheap = [i for i in range(n) if grau[i] == 0]\nheapq.heapify(heap)\nordem = []\nwhile heap:\n    u = heapq.heappop(heap)\n    ordem.append(u)\n    for w in adj[u]:\n        grau[w] ",
   "-= 1",
   "\n        if grau[w] == 0:\n            heapq.heappush(heap, w)\nprint(\" \".join(map(str, ordem)) if len(ordem) == ",
   "n",
   " else \"impossivel\")"
  ]
 },
 {
  "id": "pro24",
  "nivel": "Profissional",
  "tema": "Grafos",
  "titulo": "Dijkstra: menor custo de entrega",
  "enunciado": "Leia N, M arestas direcionadas `a b custo` e a origem; mostre o menor custo até cada vértice (`inf` se inalcançável), separados por espaço.",
  "entrada": "4\n5\n0 1 4\n0 2 1\n2 1 2\n1 3 1\n2 3 5\n0",
  "saida": "0 3 1 4",
  "testes": 2,
  "dica": "Heap de (custo, vértice); ao tirar um vértice, relaxe as arestas que saem dele.",
  "solucao": "import heapq\nn = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b, c = map(int, input().split())\n    adj[a].append((b, c))\norigem = int(input())\ndist = [float(\"inf\")] * n\ndist[origem] = 0\nheap = [(0, origem)]\nwhile heap:\n    d, u = heapq.heappop(heap)\n    if d > dist[u]:\n        continue\n    for v, c in adj[u]:\n        if d + c < dist[v]:\n            dist[v] = d + c\n            heapq.heappush(heap, (dist[v], v))\nprint(\" \".join(\"inf\" if x == float(\"inf\") else str(x) for x in dist))",
  "partes": [
   "import heapq\nn = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b, c = map(int, input().split())\n    adj[a].append((b, c))\norigem = int(input())\ndist = [float(\"inf\")] * n\ndist[origem] = 0\nheap = [(0, origem)]\nwhile heap:\n    d, u = heapq.heappop(heap)\n    if d > dist[u]:\n        continue\n    for v, c in adj[u]:\n        if ",
   "d + c < dist[v]",
   ":\n            dist[v] = d + c\n            heapq.heappush(heap, ",
   "(dist[v], v)",
   ")\nprint(\" \".join(\"inf\" if x == float(\"inf\") else str(x) for x in dist))"
  ]
 },
 {
  "id": "pro25",
  "nivel": "Profissional",
  "tema": "Grafos",
  "titulo": "Detectar ciclo em grafo direcionado",
  "enunciado": "Leia N, M arestas direcionadas e diga `sim` se houver ciclo, senão `nao`.",
  "entrada": "3\n3\n0 1\n1 2\n2 0",
  "saida": "sim",
  "testes": 2,
  "dica": "DFS com três cores: branco (não visto), cinza (na pilha atual) e preto (terminado). Achar um cinza é ciclo.",
  "solucao": "import sys\nsys.setrecursionlimit(10000)\nn = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b)\ncor = [0] * n\n\ndef tem_ciclo(u):\n    cor[u] = 1\n    for w in adj[u]:\n        if cor[w] == 1 or (cor[w] == 0 and tem_ciclo(w)):\n            return True\n    cor[u] = 2\n    return False\n\nprint(\"sim\" if any(cor[u] == 0 and tem_ciclo(u) for u in range(n)) else \"nao\")",
  "partes": [
   "import sys\nsys.setrecursionlimit(10000)\nn = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b)\ncor = [0] * n\n\ndef tem_ciclo(u):\n    cor[u] = 1\n    for w in adj[u]:\n        if cor[w] == ",
   "1",
   " or (cor[w] == 0 and tem_ciclo(w)):\n            return True\n    cor[u] = ",
   "2",
   "\n    return False\n\nprint(\"sim\" if any(cor[u] == 0 and tem_ciclo(u) for u in range(n)) else \"nao\")"
  ]
 },
 {
  "id": "pro26",
  "nivel": "Profissional",
  "tema": "Grafos",
  "titulo": "Grafo bipartido",
  "enunciado": "Leia N, M arestas não direcionadas e diga `sim` se dá para pintar os vértices com 2 cores sem vizinhos iguais.",
  "entrada": "4\n4\n0 1\n1 2\n2 3\n3 0",
  "saida": "sim",
  "testes": 2,
  "dica": "BFS pintando cada vizinho com a cor oposta; conflito = não bipartido.",
  "solucao": "from collections import deque\nn = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b); adj[b].append(a)\ncor = [-1] * n\nok = True\nfor s in range(n):\n    if cor[s] != -1:\n        continue\n    cor[s] = 0\n    fila = deque([s])\n    while fila and ok:\n        u = fila.popleft()\n        for w in adj[u]:\n            if cor[w] == -1:\n                cor[w] = 1 - cor[u]\n                fila.append(w)\n            elif cor[w] == cor[u]:\n                ok = False\nprint(\"sim\" if ok else \"nao\")",
  "partes": [
   "from collections import deque\nn = int(input())\nadj = [[] for _ in range(n)]\nfor _ in range(int(input())):\n    a, b = map(int, input().split())\n    adj[a].append(b); adj[b].append(a)\ncor = [-1] * n\nok = True\nfor s in range(n):\n    if cor[s] != -1:\n        continue\n    cor[s] = 0\n    fila = deque([s])\n    while fila and ok:\n        u = fila.popleft()\n        for w in adj[u]:\n            if cor[w] == -1:\n                cor[w] = ",
   "1 - cor[u]",
   "\n                fila.append(w)\n            elif cor[w] == ",
   "cor[u]",
   ":\n                ok = False\nprint(\"sim\" if ok else \"nao\")"
  ]
 },
 {
  "id": "pro27",
  "nivel": "Profissional",
  "tema": "Grafos",
  "titulo": "Árvore geradora mínima (Kruskal)",
  "enunciado": "Leia N, M arestas `a b custo` e mostre o custo mínimo para conectar todas as cidades.",
  "entrada": "4\n5\n0 1 1\n1 2 2\n0 2 3\n2 3 4\n1 3 5",
  "saida": "7",
  "testes": 1,
  "dica": "Ordene as arestas pelo custo e use union-find para só aceitar as que ligam grupos diferentes.",
  "solucao": "n = int(input())\narestas = sorted((c, a, b) for a, b, c in (map(int, input().split()) for _ in range(int(input()))))\npai = list(range(n))\n\ndef raiz(x):\n    while pai[x] != x:\n        pai[x] = pai[pai[x]]\n        x = pai[x]\n    return x\n\ntotal = 0\nfor c, a, b in arestas:\n    ra, rb = raiz(a), raiz(b)\n    if ra != rb:\n        pai[ra] = rb\n        total += c\nprint(total)",
  "partes": [
   "n = int(input())\narestas = sorted((c, a, b) for a, b, c in (map(int, input().split()) for _ in range(int(input()))))\npai = list(range(n))\n\ndef raiz(x):\n    while pai[x] != x:\n        pai[x] = pai[pai[x]]\n        x = pai[x]\n    return x\n\ntotal = 0\nfor c, a, b in arestas:\n    ra, rb = raiz(a), raiz(b)\n    if ra != ",
   "rb",
   ":\n        pai[ra] = rb\n        total ",
   "+= c",
   "\nprint(total)"
  ]
 },
 {
  "id": "pro28",
  "nivel": "Profissional",
  "tema": "Programação dinâmica",
  "titulo": "Maior subsequência crescente",
  "enunciado": "Leia uma lista e mostre o tamanho da maior subsequência estritamente crescente (não precisa ser contínua).",
  "entrada": "10 9 2 5 3 7 101 18",
  "saida": "4",
  "testes": 3,
  "dica": "dp[i] = 1 + max(dp[j]) para j < i com v[j] < v[i]. (Versão O(n log n) com bisect é o desafio extra.)",
  "solucao": "v = list(map(int, input().split()))\ndp = [1] * len(v)\nfor i in range(len(v)):\n    for j in range(i):\n        if v[j] < v[i]:\n            dp[i] = max(dp[i], dp[j] + 1)\nprint(max(dp))",
  "partes": [
   "v = list(map(int, input().split()))\ndp = [1] * len(v)\nfor i in range(len(v)):\n    for j in range(i):\n        if v[j] < v[i]:\n            dp[i] = max(dp[i], ",
   "dp[j] + 1",
   ")\nprint(",
   "max(dp)",
   ")"
  ]
 },
 {
  "id": "pro29",
  "nivel": "Profissional",
  "tema": "Programação dinâmica",
  "titulo": "Ladrão de casas",
  "enunciado": "Leia os valores das casas numa rua; mostre o maior valor roubando sem pegar duas casas vizinhas.",
  "entrada": "2 7 9 3 1",
  "saida": "12",
  "testes": 3,
  "dica": "melhor até i = max(melhor até i − 1, melhor até i − 2 + valor[i]).",
  "solucao": "antes, atual = 0, 0\nfor x in map(int, input().split()):\n    antes, atual = atual, max(atual, antes + x)\nprint(atual)",
  "partes": [
   "antes, atual = 0, 0\nfor x in map(int, input().split()):\n    antes, atual = atual, max(atual, ",
   "antes + x",
   ")\nprint(",
   "atual",
   ")"
  ]
 },
 {
  "id": "pro30",
  "nivel": "Profissional",
  "tema": "Programação dinâmica",
  "titulo": "Partição em duas metades iguais",
  "enunciado": "Diga `sim` se a lista de positivos pode ser dividida em dois grupos de mesma soma, senão `nao`.",
  "entrada": "1 5 11 5",
  "saida": "sim",
  "testes": 2,
  "dica": "Soma ímpar é impossível; senão, verifique se dá para formar total/2 (conjunto de somas alcançáveis).",
  "solucao": "v = list(map(int, input().split()))\ntotal = sum(v)\nif total % 2:\n    print(\"nao\")\nelse:\n    alcancaveis = {0}\n    for x in v:\n        alcancaveis |= {s + x for s in alcancaveis}\n    print(\"sim\" if total // 2 in alcancaveis else \"nao\")",
  "partes": [
   "v = list(map(int, input().split()))\ntotal = sum(v)\nif total % 2:\n    print(\"nao\")\nelse:\n    alcancaveis = {0}\n    for x in v:\n        alcancaveis |= {s + x for s in alcancaveis}\n    print(\"sim\" if ",
   "total // 2",
   " in alcancaveis else \"nao\")"
  ]
 },
 {
  "id": "pro31",
  "nivel": "Profissional",
  "tema": "Programação dinâmica",
  "titulo": "Formas de dar troco",
  "enunciado": "Leia as moedas e um valor; mostre de quantas formas dá para formar o valor (a ordem não importa).",
  "entrada": "1 2 5\n5",
  "saida": "4",
  "testes": 3,
  "dica": "formas[v] += formas[v − moeda], percorrendo moeda por moeda (por fora) para não contar ordens diferentes.",
  "solucao": "moedas = list(map(int, input().split()))\nalvo = int(input())\nformas = [1] + [0] * alvo\nfor m in moedas:\n    for v in range(m, alvo + 1):\n        formas[v] += formas[v - m]\nprint(formas[alvo])",
  "partes": [
   "moedas = list(map(int, input().split()))\nalvo = int(input())\nformas = [1] + [0] * alvo\nfor m in moedas:\n    for v in range(m, alvo + 1):\n        formas[v] += ",
   "formas[v - m]",
   "\nprint(formas[",
   "alvo",
   "])"
  ]
 },
 {
  "id": "pro32",
  "nivel": "Profissional",
  "tema": "Programação dinâmica",
  "titulo": "Decodificar mensagem",
  "enunciado": "Com A=1, B=2, ..., Z=26, mostre de quantas formas a sequência de dígitos pode ser decodificada.",
  "entrada": "12",
  "saida": "2",
  "testes": 4,
  "dica": "formas[i] considera o último dígito sozinho (se não for 0) e os dois últimos juntos (se entre 10 e 26).",
  "solucao": "s = input()\nformas = [1] + [0] * len(s)\nfor i in range(1, len(s) + 1):\n    if s[i - 1] != \"0\":\n        formas[i] += formas[i - 1]\n    if i >= 2 and 10 <= int(s[i - 2:i]) <= 26:\n        formas[i] += formas[i - 2]\nprint(formas[len(s)])",
  "partes": [
   "s = input()\nformas = [1] + [0] * len(s)\nfor i in range(1, len(s) + 1):\n    if s[i - 1] != \"0\":\n        formas[i] += formas[i - 1]\n    if i >= 2 and ",
   "10 <= int(s[i - 2:i]) <= 26",
   ":\n        formas[i] += ",
   "formas[i - 2]",
   "\nprint(formas[len(s)])"
  ]
 },
 {
  "id": "pro33",
  "nivel": "Profissional",
  "tema": "Programação dinâmica",
  "titulo": "Maior quadrado de 1s",
  "enunciado": "Leia L e C e uma matriz de 0 e 1; mostre a área do maior quadrado só de 1s.",
  "entrada": "4 5\n10100\n10111\n11111\n10010",
  "saida": "4",
  "testes": 2,
  "dica": "lado[i][j] = 1 + min(cima, esquerda, diagonal) quando a casa é 1.",
  "solucao": "l, c = map(int, input().split())\ng = [input() for _ in range(l)]\nlado = [[0] * (c + 1) for _ in range(l + 1)]\nmelhor = 0\nfor i in range(1, l + 1):\n    for j in range(1, c + 1):\n        if g[i - 1][j - 1] == \"1\":\n            lado[i][j] = 1 + min(lado[i - 1][j], lado[i][j - 1], lado[i - 1][j - 1])\n            melhor = max(melhor, lado[i][j])\nprint(melhor * melhor)",
  "partes": [
   "l, c = map(int, input().split())\ng = [input() for _ in range(l)]\nlado = [[0] * (c + 1) for _ in range(l + 1)]\nmelhor = 0\nfor i in range(1, l + 1):\n    for j in range(1, c + 1):\n        if g[i - 1][j - 1] == \"1\":\n            lado[i][j] = 1 + min(lado[i - 1][j], lado[i][j - 1], ",
   "lado[i - 1][j - 1]",
   ")\n            melhor = max(melhor, lado[i][j])\nprint(",
   "melhor * melhor",
   ")"
  ]
 },
 {
  "id": "pro34",
  "nivel": "Profissional",
  "tema": "Programação dinâmica",
  "titulo": "Corte de barra",
  "enunciado": "Leia os preços de pedaços de tamanho 1..N (numa linha); mostre o maior valor vendendo uma barra de tamanho N cortada como quiser.",
  "entrada": "1 5 8 9 10 17 17 20",
  "saida": "22",
  "testes": 2,
  "dica": "melhor[n] = max(preço[k] + melhor[n − k]) para cada primeiro corte k.",
  "solucao": "preco = [0] + list(map(int, input().split()))\nn = len(preco) - 1\nmelhor = [0] * (n + 1)\nfor t in range(1, n + 1):\n    melhor[t] = max(preco[k] + melhor[t - k] for k in range(1, t + 1))\nprint(melhor[n])",
  "partes": [
   "preco = [0] + list(map(int, input().split()))\nn = len(preco) - 1\nmelhor = [0] * (n + 1)\nfor t in range(1, n + 1):\n    melhor[t] = max(preco[k] + ",
   "melhor[t - k]",
   " for k in range(1, ",
   "t + 1",
   "))\nprint(melhor[n])"
  ]
 },
 {
  "id": "pro35",
  "nivel": "Profissional",
  "tema": "Programação dinâmica",
  "titulo": "Menor custo na grade",
  "enunciado": "Leia L e C e uma grade de custos; mostre o menor custo do canto superior esquerdo ao inferior direito, andando para a direita ou para baixo.",
  "entrada": "3 3\n1 3 1\n1 5 1\n4 2 1",
  "saida": "7",
  "testes": 1,
  "dica": "custo[i][j] += min(de cima, da esquerda), tratando a primeira linha e a primeira coluna.",
  "solucao": "l, c = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(l)]\nfor i in range(l):\n    for j in range(c):\n        if i == 0 and j == 0:\n            continue\n        cima = g[i - 1][j] if i > 0 else float(\"inf\")\n        esq = g[i][j - 1] if j > 0 else float(\"inf\")\n        g[i][j] += min(cima, esq)\nprint(g[l - 1][c - 1])",
  "partes": [
   "l, c = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(l)]\nfor i in range(l):\n    for j in range(c):\n        if i == 0 and j == 0:\n            continue\n        cima = g[i - 1][j] if i > 0 else float(\"inf\")\n        esq = g[i][j - 1] if j > 0 else float(\"inf\")\n        g[i][j] += ",
   "min(cima, esq)",
   "\nprint(g[",
   "l - 1",
   "][c - 1])"
  ]
 },
 {
  "id": "pro36",
  "nivel": "Profissional",
  "tema": "Backtracking",
  "titulo": "Combinações que somam o alvo",
  "enunciado": "Leia candidatos distintos e um alvo; mostre todas as combinações (pode repetir número) que somam o alvo, cada uma em ordem crescente, em ordem lexicográfica.",
  "entrada": "2 3 6 7\n7",
  "saida": "2 2 3\n7",
  "testes": 2,
  "dica": "Escolha a partir do índice atual (para não repetir combinações) e desfaça a escolha ao voltar.",
  "solucao": "cand = sorted(map(int, input().split()))\nalvo = int(input())\nr = []\n\ndef busca(inicio, resto, atual):\n    if resto == 0:\n        r.append(\" \".join(map(str, atual)))\n        return\n    for i in range(inicio, len(cand)):\n        if cand[i] > resto:\n            break\n        atual.append(cand[i])\n        busca(i, resto - cand[i], atual)\n        atual.pop()\n\nbusca(0, alvo, [])\nprint(\"\\n\".join(r))",
  "partes": [
   "cand = sorted(map(int, input().split()))\nalvo = int(input())\nr = []\n\ndef busca(inicio, resto, atual):\n    if resto == 0:\n        r.append(\" \".join(map(str, atual)))\n        return\n    for i in range(inicio, len(cand)):\n        if cand[i] > resto:\n            break\n        atual.append(cand[i])\n        busca(",
   "i",
   ", resto - cand[i], atual)\n        atual.",
   "pop()",
   "\n\nbusca(0, alvo, [])\nprint(\"\\n\".join(r))"
  ]
 },
 {
  "id": "pro37",
  "nivel": "Profissional",
  "tema": "Backtracking",
  "titulo": "Palavra no caça-palavras",
  "enunciado": "Leia L e C, a grade de letras e uma palavra; diga `sim` se ela puder ser formada por casas vizinhas (4 direções) sem repetir casa.",
  "entrada": "3 4\nABCE\nSFCS\nADEE\nABCCED",
  "saida": "sim",
  "testes": 2,
  "dica": "DFS a partir de cada casa; marque a casa como usada e desmarque ao voltar.",
  "solucao": "l, c = map(int, input().split())\ng = [list(input()) for _ in range(l)]\np = input()\n\ndef busca(i, j, k):\n    if k == len(p):\n        return True\n    if not (0 <= i < l and 0 <= j < c) or g[i][j] != p[k]:\n        return False\n    g[i][j] = \"#\"\n    achou = any(busca(i + di, j + dj, k + 1) for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)))\n    g[i][j] = p[k]\n    return achou\n\nprint(\"sim\" if any(busca(i, j, 0) for i in range(l) for j in range(c)) else \"nao\")",
  "partes": [
   "l, c = map(int, input().split())\ng = [list(input()) for _ in range(l)]\np = input()\n\ndef busca(i, j, k):\n    if k == len(p):\n        return True\n    if not (0 <= i < l and 0 <= j < c) or g[i][j] != p[k]:\n        return False\n    g[i][j] = \"#\"\n    achou = any(busca(i + di, j + dj, ",
   "k + 1",
   ") for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)))\n    g[i][j] = ",
   "p[k]",
   "\n    return achou\n\nprint(\"sim\" if any(busca(i, j, 0) for i in range(l) for j in range(c)) else \"nao\")"
  ]
 },
 {
  "id": "pro38",
  "nivel": "Profissional",
  "tema": "Backtracking",
  "titulo": "Resolver Sudoku 4 × 4",
  "enunciado": "Leia um Sudoku 4 × 4 (dígitos 1-4, `0` é vazio, uma linha por linha) e mostre a solução.",
  "entrada": "1000\n0003\n0400\n2000",
  "saida": "1342\n4213\n3421\n2134",
  "testes": 1,
  "dica": "Ache uma casa vazia, tente cada dígito válido (linha, coluna e bloco 2 × 2) e volte se travar.",
  "solucao": "g = [list(map(int, input())) for _ in range(4)]\n\ndef valido(i, j, d):\n    if d in g[i] or d in (g[k][j] for k in range(4)):\n        return False\n    bi, bj = 2 * (i // 2), 2 * (j // 2)\n    return all(g[a][b] != d for a in range(bi, bi + 2) for b in range(bj, bj + 2))\n\ndef resolver():\n    for i in range(4):\n        for j in range(4):\n            if g[i][j] == 0:\n                for d in range(1, 5):\n                    if valido(i, j, d):\n                        g[i][j] = d\n                        if resolver():\n                            return True\n                        g[i][j] = 0\n                return False\n    return True\n\nresolver()\nfor linha in g:\n    print(\"\".join(map(str, linha)))",
  "partes": [
   "g = [list(map(int, input())) for _ in range(4)]\n\ndef valido(i, j, d):\n    if d in g[i] or d in (g[k][j] for k in range(4)):\n        return False\n    bi, bj = 2 * (i // 2), 2 * (j // 2)\n    return all(g[a][b] != d for a in range(bi, bi + 2) for b in range(bj, bj + 2))\n\ndef resolver():\n    for i in range(4):\n        for j in range(4):\n            if g[i][j] == 0:\n                for d in range(1, 5):\n                    if valido(i, j, d):\n                        g[i][j] = d\n                        if ",
   "resolver()",
   ":\n                            return True\n                        g[i][j] = ",
   "0",
   "\n                return False\n    return True\n\nresolver()\nfor linha in g:\n    print(\"\".join(map(str, linha)))"
  ]
 },
 {
  "id": "pro39",
  "nivel": "Profissional",
  "tema": "Bits e matemática",
  "titulo": "Contar bits 1",
  "enunciado": "Leia N e mostre quantos bits 1 há na sua representação binária, usando operações de bit.",
  "entrada": "11",
  "saida": "3",
  "testes": 3,
  "dica": "n & (n − 1) apaga o bit 1 mais baixo; conte quantas vezes dá para fazer isso.",
  "solucao": "n = int(input())\nconta = 0\nwhile n:\n    n &= n - 1\n    conta += 1\nprint(conta)",
  "partes": [
   "n = int(input())\nconta = 0\nwhile n:\n    n ",
   "&= n - 1",
   "\n    conta += 1\nprint(",
   "conta",
   ")"
  ]
 },
 {
  "id": "pro40",
  "nivel": "Profissional",
  "tema": "Bits e matemática",
  "titulo": "Potência de 2",
  "enunciado": "Diga `sim` se N for potência de 2, senão `nao`, em O(1).",
  "entrada": "64",
  "saida": "sim",
  "testes": 4,
  "dica": "Uma potência de 2 tem um único bit 1: n > 0 and n & (n − 1) == 0.",
  "solucao": "n = int(input())\nprint(\"sim\" if n > 0 and n & (n - 1) == 0 else \"nao\")",
  "partes": [
   "n = int(input())\nprint(\"sim\" if n > 0 and ",
   "n & (n - 1) == 0",
   " else \"nao\")"
  ]
 },
 {
  "id": "pro41",
  "nivel": "Profissional",
  "tema": "Bits e matemática",
  "titulo": "O único sem par (XOR)",
  "enunciado": "Na lista, todo número aparece duas vezes, exceto um. Mostre-o em O(n) e memória O(1).",
  "entrada": "4 1 2 1 2",
  "saida": "4",
  "testes": 2,
  "dica": "x ^ x = 0 e x ^ 0 = x: o XOR de todos sobra só o solitário.",
  "solucao": "r = 0\nfor x in map(int, input().split()):\n    r ^= x\nprint(r)",
  "partes": [
   "r = 0\nfor x in map(int, input().split()):\n    r ",
   "^=",
   " x\nprint(r)"
  ]
 },
 {
  "id": "pro42",
  "nivel": "Profissional",
  "tema": "Bits e matemática",
  "titulo": "Potência modular",
  "enunciado": "Leia b, e e m e mostre b^e mod m com exponenciação rápida (e pode ter muitos dígitos).",
  "entrada": "2\n10\n1000",
  "saida": "24",
  "testes": 3,
  "dica": "Enquanto e > 0: se e for ímpar, multiplique o resultado por b; eleve b ao quadrado e divida e por 2, sempre com mod m.",
  "solucao": "b = int(input())\ne = int(input())\nm = int(input())\nr = 1 % m\nb %= m\nwhile e > 0:\n    if e & 1:\n        r = r * b % m\n    b = b * b % m\n    e >>= 1\nprint(r)",
  "partes": [
   "b = int(input())\ne = int(input())\nm = int(input())\nr = 1 % m\nb %= m\nwhile e > 0:\n    if e & 1:\n        r = ",
   "r * b % m",
   "\n    b = b * b % m\n    e ",
   ">>= 1",
   "\nprint(r)"
  ]
 },
 {
  "id": "pro43",
  "nivel": "Profissional",
  "tema": "Bits e matemática",
  "titulo": "Fatoração em primos",
  "enunciado": "Leia N e mostre a fatoração no formato `2^3 * 3 * 5^2`.",
  "entrada": "600",
  "saida": "2^3 * 3 * 5^2",
  "testes": 3,
  "dica": "Divida por d enquanto der, contando o expoente; d sobe até d² > n; o que sobrar > 1 é primo.",
  "solucao": "n = int(input())\nfatores = []\nd = 2\nwhile d * d <= n:\n    e = 0\n    while n % d == 0:\n        n //= d\n        e += 1\n    if e:\n        fatores.append(f\"{d}^{e}\" if e > 1 else str(d))\n    d += 1\nif n > 1:\n    fatores.append(str(n))\nprint(\" * \".join(fatores))",
  "partes": [
   "n = int(input())\nfatores = []\nd = 2\nwhile d * d <= n:\n    e = 0\n    while n % d == 0:\n        n //= d\n        e ",
   "+= 1",
   "\n    if e:\n        fatores.append(f\"{d}^{e}\" if e > 1 else str(d))\n    d += 1\nif ",
   "n > 1",
   ":\n    fatores.append(str(n))\nprint(\" * \".join(fatores))"
  ]
 },
 {
  "id": "pro44",
  "nivel": "Profissional",
  "tema": "Bits e matemática",
  "titulo": "Todos os subconjuntos por bits",
  "enunciado": "Leia uma lista e mostre a soma de cada subconjunto, gerado com uma máscara de bits de 0 a 2^n − 1, em ordem da máscara.",
  "entrada": "1 2 4",
  "saida": "0 1 2 3 4 5 6 7",
  "testes": 2,
  "dica": "O bit i da máscara diz se o elemento i entra: mascara >> i & 1.",
  "solucao": "v = list(map(int, input().split()))\nn = len(v)\nprint(\" \".join(str(sum(v[i] for i in range(n) if mascara >> i & 1)) for mascara in range(1 << n)))",
  "partes": [
   "v = list(map(int, input().split()))\nn = len(v)\nprint(\" \".join(str(sum(v[i] for i in range(n) if ",
   "mascara >> i & 1",
   ")) for mascara in range(",
   "1 << n",
   ")))"
  ]
 },
 {
  "id": "pro45",
  "nivel": "Profissional",
  "tema": "Parsing e projeto",
  "titulo": "Calculadora com precedência",
  "enunciado": "Avalie uma expressão com inteiros, + - * / (divisão inteira) e parênteses, **sem eval**. Mostre o resultado.",
  "entrada": "2 + 3 * 4",
  "saida": "14",
  "testes": 4,
  "dica": "Analisador recursivo: expressao = termo (+|- termo)*; termo = fator (*|/ fator)*; fator = número ou (expressao).",
  "solucao": "import re\ntokens = re.findall(r\"\\d+|[-+*/()]\", input())\npos = 0\n\ndef olhar():\n    return tokens[pos] if pos < len(tokens) else None\n\ndef pegar():\n    global pos\n    pos += 1\n    return tokens[pos - 1]\n\ndef fator():\n    t = pegar()\n    if t == \"(\":\n        v = expressao()\n        pegar()\n        return v\n    return int(t)\n\ndef termo():\n    v = fator()\n    while olhar() in (\"*\", \"/\"):\n        v = v * fator() if pegar() == \"*\" else v // fator()\n    return v\n\ndef expressao():\n    v = termo()\n    while olhar() in (\"+\", \"-\"):\n        v = v + termo() if pegar() == \"+\" else v - termo()\n    return v\n\nprint(expressao())",
  "partes": [
   "import re\ntokens = re.findall(r\"\\d+|[-+*/()]\", input())\npos = 0\n\ndef olhar():\n    return tokens[pos] if pos < len(tokens) else None\n\ndef pegar():\n    global pos\n    pos += 1\n    return tokens[pos - 1]\n\ndef fator():\n    t = pegar()\n    if t == \"(\":\n        v = expressao()\n        pegar()\n        return v\n    return int(t)\n\ndef termo():\n    v = fator()\n    while olhar() in (\"*\", \"/\"):\n        v = v * fator() if pegar() == \"*\" else ",
   "v // fator()",
   "\n    return v\n\ndef expressao():\n    v = ",
   "termo()",
   "\n    while olhar() in (\"+\", \"-\"):\n        v = v + termo() if pegar() == \"+\" else v - termo()\n    return v\n\nprint(expressao())"
  ]
 },
 {
  "id": "pro46",
  "nivel": "Profissional",
  "tema": "Parsing e projeto",
  "titulo": "Relatório de vendas em CSV",
  "enunciado": "Leia linhas CSV `data,vendedor,valor` (com cabeçalho) até `fim`. Mostre o total por vendedor (do maior para o menor, 2 casas) e o dia de maior venda.",
  "entrada": "data,vendedor,valor\n01/03,ana,100.5\n01/03,rui,50\n02/03,ana,30\n02/03,rui,200\nfim",
  "saida": "rui 250.00\nana 130.50\ndia: 02/03",
  "testes": 1,
  "dica": "Dois dicionários: um por vendedor e outro por dia; ordene o primeiro pelo total decrescente.",
  "solucao": "input()\npor_vendedor, por_dia = {}, {}\nwhile (linha := input()) != \"fim\":\n    data, vendedor, valor = linha.split(\",\")\n    valor = float(valor)\n    por_vendedor[vendedor] = por_vendedor.get(vendedor, 0) + valor\n    por_dia[data] = por_dia.get(data, 0) + valor\nfor v in sorted(por_vendedor, key=por_vendedor.get, reverse=True):\n    print(f\"{v} {por_vendedor[v]:.2f}\")\nprint(\"dia:\", max(por_dia, key=por_dia.get))",
  "partes": [
   "input()\npor_vendedor, por_dia = {}, {}\nwhile (linha := input()) != \"fim\":\n    data, vendedor, valor = linha.split(\",\")\n    valor = float(valor)\n    por_vendedor[vendedor] = por_vendedor.get(vendedor, 0) + valor\n    por_dia[data] = ",
   "por_dia.get(data, 0) + valor",
   "\nfor v in sorted(por_vendedor, key=por_vendedor.get, reverse=",
   "True",
   "):\n    print(f\"{v} {por_vendedor[v]:.2f}\")\nprint(\"dia:\", max(por_dia, key=por_dia.get))"
  ]
 },
 {
  "id": "pro47",
  "nivel": "Profissional",
  "tema": "Parsing e projeto",
  "titulo": "Validar JSON de colchetes e aspas",
  "enunciado": "Diga `sim` se o texto tem chaves, colchetes e aspas duplas bem fechados (ignorando o que está dentro das aspas), senão `nao`.",
  "entrada": "{\"a\": [1, 2, {\"b\": \"x]\"}]}",
  "saida": "sim",
  "testes": 3,
  "dica": "Pilha para { e [; uma variável diz se você está dentro de uma string (e o que está dentro dela não conta).",
  "solucao": "s = input()\npilha = []\ndentro = False\nok = True\nfor c in s:\n    if c == '\"':\n        dentro = not dentro\n    elif dentro:\n        continue\n    elif c in \"{[\":\n        pilha.append(c)\n    elif c in \"}]\":\n        if not pilha or pilha.pop() != {\"}\": \"{\", \"]\": \"[\"}[c]:\n            ok = False\n            break\nprint(\"sim\" if ok and not pilha and not dentro else \"nao\")",
  "partes": [
   "s = input()\npilha = []\ndentro = False\nok = True\nfor c in s:\n    if c == '\"':\n        dentro = ",
   "not dentro",
   "\n    elif dentro:\n        continue\n    elif c in \"{[\":\n        pilha.append(c)\n    elif c in \"}]\":\n        if not pilha or pilha.pop() != {\"}\": \"{\", \"]\": \"[\"}[c]:\n            ok = False\n            break\nprint(\"sim\" if ok and not pilha and not ",
   "dentro",
   " else \"nao\")"
  ]
 },
 {
  "id": "pro48",
  "nivel": "Profissional",
  "tema": "Parsing e projeto",
  "titulo": "Agenda sem conflito",
  "enunciado": "Leia N compromissos `HH:MM HH:MM` e diga `ok` se nenhum se sobrepõe, ou mostre o primeiro par em conflito (na ordem de início).",
  "entrada": "3\n09:00 10:00\n10:00 11:00\n13:00 14:00",
  "saida": "ok",
  "testes": 2,
  "dica": "Converta para minutos, ordene pelo início e compare cada um com o anterior.",
  "solucao": "def m(h):\n    a, b = map(int, h.split(\":\"))\n    return a * 60 + b\n\nitens = sorted((input().split() for _ in range(int(input()))), key=lambda t: m(t[0]))\nfor (a1, b1), (a2, b2) in zip(itens, itens[1:]):\n    if m(a2) < m(b1):\n        print(f\"conflito: {a1}-{b1} e {a2}-{b2}\")\n        break\nelse:\n    print(\"ok\")",
  "partes": [
   "def m(h):\n    a, b = map(int, h.split(\":\"))\n    return a * 60 + b\n\nitens = sorted((input().split() for _ in range(int(input()))), key=lambda t: ",
   "m(t[0])",
   ")\nfor (a1, b1), (a2, b2) in zip(itens, itens[1:]):\n    if m(a2) < ",
   "m(b1)",
   ":\n        print(f\"conflito: {a1}-{b1} e {a2}-{b2}\")\n        break\nelse:\n    print(\"ok\")"
  ]
 },
 {
  "id": "pro49",
  "nivel": "Profissional",
  "tema": "Parsing e projeto",
  "titulo": "Encurtador de URL",
  "enunciado": "Mapeie URLs para códigos curtos em base 62 a partir do contador 1000 (`0-9a-zA-Z`). Comandos: `curto URL` (mostra o código; a mesma URL devolve o mesmo código), `longo CODIGO` (mostra a URL ou `nao existe`) e `fim`.",
  "entrada": "curto https://a.com\ncurto https://b.com\ncurto https://a.com\nlongo g9\nlongo zz\nfim",
  "saida": "g8\ng9\ng8\nhttps://b.com\nnao existe",
  "testes": 1,
  "dica": "Dois dicionários (URL → código e código → URL) e a conversão do contador para base 62.",
  "solucao": "ALFA = \"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ\"\n\ndef base62(n):\n    r = \"\"\n    while n:\n        r = ALFA[n % 62] + r\n        n //= 62\n    return r\n\npara_codigo, para_url = {}, {}\ncontador = 1000\nwhile (cmd := input()) != \"fim\":\n    acao, valor = cmd.split()\n    if acao == \"curto\":\n        if valor not in para_codigo:\n            cod = base62(contador)\n            contador += 1\n            para_codigo[valor], para_url[cod] = cod, valor\n        print(para_codigo[valor])\n    else:\n        print(para_url.get(valor, \"nao existe\"))",
  "partes": [
   "ALFA = \"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ\"\n\ndef base62(n):\n    r = \"\"\n    while n:\n        r = ALFA[",
   "n % 62",
   "] + r\n        n //= 62\n    return r\n\npara_codigo, para_url = {}, {}\ncontador = 1000\nwhile (cmd := input()) != \"fim\":\n    acao, valor = cmd.split()\n    if acao == \"curto\":\n        if valor not in para_codigo:\n            cod = base62(contador)\n            contador += 1\n            para_codigo[valor], para_url[cod] = cod, valor\n        print(",
   "para_codigo[valor]",
   ")\n    else:\n        print(para_url.get(valor, \"nao existe\"))"
  ]
 }
];
