import fs from 'node:fs';
import pc from 'picocolors';

import {
  lerValor,
  lerPessoas,
  somarItens,
  montarRecibo
} from '../regras/conta.js';

const texto = fs.readFileSync(
  'src/data/conta.json',
  'utf-8'
);

const conta = JSON.parse(texto);

let pessoas = conta.pessoas;

if (process.argv[3] !== undefined) {
  pessoas = lerPessoas(process.argv[3]);
}

let subtotalCentavos = somarItens(conta.itens);

if (process.argv[2] !== undefined) {
  subtotalCentavos = lerValor(process.argv[2]);
}

if (subtotalCentavos === null) {
  console.log(
    `Valor inválido: "${process.argv[2]}". Digite como 187,50 ou "R$ 187,50".`
  );
} else if (pessoas === null) {
  console.log(
    `Número de pessoas inválido: "${process.argv[3]}". Digite um número inteiro de 1 a 50.`
  );
} else {
  const recibo = montarRecibo({
    restaurante: conta.restaurante,
    subtotal: subtotalCentavos,
    percentual: conta.gorjeta,
    pessoas: pessoas,
    data: new Date()
  });

  console.log(pc.bold('Racha-conta'));
  console.log(recibo);
}