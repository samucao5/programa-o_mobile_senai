import fs from 'node:fs';
import pc from 'picocolors';
import { paraCentavos, calcularGorjeta, formatarReais, lerValor, lerPessoas } from '../regras/conta.js';


const texto = fs.readFileSync('src/data/conta.json', 'utf-8');
const conta = JSON.parse(texto);
let pessoas = conta.pessoas;
if (process.argv[3]) {
  pessoas = lerPessoas(process.argv[3]);
}

if (pessoas === null) {
  console.log(`Número de pessoas inválido: "${process.argv[3]}". Digite um número inteiro de 1 a 50.`);
} else {

console.log(pc.bold('Racha-conta:'), conta.restaurante);
console.log('Pessoas na mesa:', pessoas);
console.log('Itens na conta:', conta.itens.length);
console.table(conta.itens);
const subtotal = conta.itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
console.log('Subtotal: R$', subtotal.toFixed(2));

const unidades = conta.itens.reduce((total, item) => total + item.quantidade, 0);
const caros = conta.itens.filter((item) => item.preco > 50);

console.log(pc.bold("unidades pedidas:"), unidades);
console.log(pc.bold("Itens acima de R$ 50:"), caros.length);



let subtotalCentavos = paraCentavos(subtotal);
if (process.argv[2]) {
  subtotalCentavos = lerValor(process.argv[2]);
}
const gorjetaCentavos = calcularGorjeta(subtotalCentavos, conta.gorjeta);
const totalCentavos = subtotalCentavos + gorjetaCentavos;

console.log(`Subtotal: R$ ${formatarReais(subtotalCentavos)}`);
console.log(`Gorjeta (${conta.gorjeta}%): R$ ${formatarReais(gorjetaCentavos)}`);
console.log(`Total: R$ ${formatarReais(totalCentavos)}`);

const PorPessoa = Math.floor(totalCentavos / pessoas);
const sobra = totalCentavos % pessoas;
console.log(`Por pessoa: R$ ${formatarReais(PorPessoa)}`);
console.log(`Centavos que sobram: ${formatarReais(sobra)}`);

//console.log(calcularGorjeta(18750));
//console.log(calcularGorjeta(18750, 15));

//console.log(formatarReais(18750));
//console.log(formatarReais(5));

}