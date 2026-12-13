import { calcularGorjeta, paraCentavos, formatarReais, lerValor, lerPessoas ,somarItens, dividirConta, formatarDataHora, montarRecibo} from './conta.js';

test('gorjeta de 10% sobre R$ 187,50 é R$ 18,75', () => {
  expect(calcularGorjeta(18750, 10)).toBe(1875);
});

test.each([
  [18750, 10, 1875],
  [3330, 15, 500],
  [18755, 10, 1876],
  [8000, 0, 0],
])('calcularGorjeta(%i, %i) dá %i', (subtotal, percentual, esperado) => {
  expect(calcularGorjeta(subtotal, percentual)).toBe(esperado);
});

test('sem o percentual, a gorjeta é de 10%', () => {
  expect(calcularGorjeta(18750)).toBe(1875);
});

test.each([
    [187.5, 18750],
    [72.9, 7290],
    [(0.1 + 0.2), 30],
])('paraCentavos(%i), é esperado %i', (valorEntrada, valorSaida) => {
        expect(paraCentavos(valorEntrada)).toBe(valorSaida);
    });

test.each([
    [18750, 'R$ 187,50'],
    [5, 'R$ 0,05'],
])('FormataReais(%i), é esperado %s', (valorEntrada, valorSaida) => {
        expect(formatarReais(valorEntrada)).toEqual(valorSaida);
    });

test.each([
  ['187,50', 18750],
  ['R$ 187,50', 18750],
  ['R$187,50', 18750],
  ['  187,5 ', 18750],
  ['187.50', 18750],
  ['187', 18700],
])('lerValor("%s") dá %i', (texto, esperado) => {
  expect(lerValor(texto)).toBe(esperado);
});

test.each([
    [18750, 'R$ 187,50'],
    [5, 'R$ 0,05'],
])('FormatarReais(%i) da %s', (valorEntrada, valorSaida) => {
    expect(formatarReais(valorEntrada)).toEqual(valorSaida);
});

test.each([
  ['4', 4],
  [' 4 ', 4],
  ['1', 1],
  ['50', 50],
])('lerPessoas("%s") dá %i', (texto, esperado) => {
  expect(lerPessoas(texto)).toBe(esperado);
});

test.each(['', '0', '51', '2,5', '-3', 'três'])('lerPessoas("%s") dá null', (texto) => {
  expect(lerPessoas(texto)).toBe(null);
});

test('somarItens soma a conta de exemplo em centavos', () => {
  const itens = [
    { descricao: 'Pizza grande marguerita', quantidade: 1, preco: 72.9 },
    { descricao: 'Pizza grande calabresa', quantidade: 1, preco: 68.9 },
    { descricao: 'Refrigerante 2 litros', quantidade: 2, preco: 14.5 },
    { descricao: 'Petit gâteau', quantidade: 1, preco: 16.7 },
  ];
  expect(somarItens(itens)).toBe(18750);
});

test('somarItens de uma lista vazia dá 0', () => {
  expect(somarItens([])).toBe(0);
});

test.each([
  [10000, 3, [3334, 3333, 3333]],
  [20625, 4, [5157, 5156, 5156, 5156]],
  [11000, 3, [3667, 3667, 3666]],
  [9000, 1, [9000]],
  [2, 3, [1, 1, 0]],
])(
  'dividirConta(%i, %i) dá %j',
  (total, pessoas, esperado) => {
    expect(dividirConta(total, pessoas)).toEqual(esperado);
  }
);

test('a soma das partes de dividirConta(20625, 4) é 20625', () => {
  const partes = dividirConta(20625, 4);

  let soma = 0;

  for (const parte of partes) {
    soma += parte;
  }

  expect(soma).toBe(20625);
});

test('formatarDataHora mostra dia, mês, ano, hora e minuto', () => {
  const data = new Date(2026, 9, 28, 19, 42);
  expect(formatarDataHora(data)).toBe('28/10/2026 19:42');
});

test('formatarDataHora põe zero à esquerda', () => {
  const data = new Date(2026, 2, 5, 9, 7);
  expect(formatarDataHora(data)).toBe('05/03/2026 09:07');
});

test('montarRecibo devolve as 9 linhas esperadas', () => {
  const recibo = montarRecibo({
    restaurante: 'Cantina Bella Nonna',
    subtotal: 18750,
    percentual: 10,
    pessoas: 4,
    data: new Date(2026, 9, 28, 19, 42)
  });

  const linhas = recibo.split('\n');

  expect(linhas).toEqual([
    'Cantina Bella Nonna',
    '28/10/2026 19:42',
    'Subtotal: R$ 187,50',
    'Gorjeta (10%): R$ 18,75',
    'Total: R$ 206,25',
    'Pessoa 1: R$ 51,57',
    'Pessoa 2: R$ 51,56',
    'Pessoa 3: R$ 51,56',
    'Pessoa 4: R$ 51,56'
  ]);
});