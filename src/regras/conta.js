export function paraCentavos(reais) {
  return Math.round(reais * 100);
}

export function calcularGorjeta(subtotal, percentual = 10) {
  return Math.round(subtotal * percentual / 100);
}

export function formatarReais(Centavos) {
  return `R$ ${(Centavos / 100).toFixed(2).replace('.', ',')}`;
}

export function lerValor(texto) {
    let limpo = texto.trim();

    if (limpo === '') {
        return null;
    }

    limpo = limpo.replace('R$', '').trim();

    const partes = limpo.replace('.', ',').split(',');

    if (partes.length > 2) {
        return null;
    }

    if (partes.length === 2 && partes[1].length > 2) {
        return null;
    }

    limpo = limpo.replace(',', '.');

    const valor = Number(limpo);

    if (Number.isNaN(valor)) {
        return null;
    }

    if (valor <= 0) {
        return null;
    }

    return paraCentavos(valor);
}

export function lerPessoas(texto) {
  const pessoas = Number(texto.trim());
  if (Number.isInteger(pessoas) && pessoas >= 1 && pessoas <= 50) {
    return pessoas;
  }
  return null;
}

export function somarItens(itens) {
  let soma = 0;
  for (const item of itens) {
    soma = soma + paraCentavos(item.preco) * item.quantidade;
  }
  return soma;
}

export function dividirConta(total, pessoas) {
  const parte = Math.floor(total / pessoas);
  const sobra = total % pessoas;
  const partes = [];
  for (let i = 0; i < pessoas; i++) {
    if (i < sobra) {
      partes.push(parte + 1);
    } else {
      partes.push(parte);
    }
  }
  return partes;
}

export function formatarDataHora(data) {
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();
  const hora = String(data.getHours()).padStart(2, '0');
  const minuto = String(data.getMinutes()).padStart(2, '0');
  return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}

export function montarRecibo(dados) {
  const gorjeta = calcularGorjeta(dados.subtotal, dados.percentual);
  const total = dados.subtotal + gorjeta;
  const partes = dividirConta(total, dados.pessoas);

  const linhas = [];

  linhas.push(dados.restaurante);
  linhas.push(formatarDataHora(dados.data));
  linhas.push(`Subtotal: ${formatarReais(dados.subtotal)}`);
  linhas.push(`Gorjeta (${dados.percentual}%): ${formatarReais(gorjeta)}`);
  linhas.push(`Total: ${formatarReais(total)}`);

  for (let i = 0; i < partes.length; i++) {
    linhas.push(`Pessoa ${i + 1}: ${formatarReais(partes[i])}`);
  }

  return linhas.join('\n');
}