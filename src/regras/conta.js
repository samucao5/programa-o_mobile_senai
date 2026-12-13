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

