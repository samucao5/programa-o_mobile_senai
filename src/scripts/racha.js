import fs from 'node:fs';
import pc from 'picocolors';

const texto = fs.readFileSync('src/data/conta.json', 'utf-8');
const conta = JSON.parse(texto);

console.log(pc.bold('Racha-conta:'), conta.restaurante);
console.log('Pessoas na mesa:', conta.pessoas);
console.log('Itens na conta:', conta.itens.length);
console.table(conta.itens);
const subtotal = conta.itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
console.log('Subtotal: R$', subtotal.toFixed(2));

const unidades = conta.itens.reduce((total, item) => total + item.quantidade, 0);
const caros = conta.itens.filter((item) => item.preco > 50);

console.log(pc.bold("unidades pedidas:"),unidades);
console.log(pc.bold("Itens acima de R$ 50:"),caros.length);
