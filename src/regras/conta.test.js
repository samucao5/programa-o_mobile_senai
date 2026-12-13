import { calcularGorjeta, paraCentavos, formatarReais, lerValor, lerPessoas} from './conta.js';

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
