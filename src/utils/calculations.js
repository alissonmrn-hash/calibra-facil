export function calcularResultadoEsperado(tipo, inputs) {
  const v = (k) => parseFloat(inputs[k]) || 0;

  if (tipo === 'semeadora_fertilizante' || tipo === 'semeadora_semente') {
    const area = (v('distanciaColeta') * (v('espacamentoLinhas') / 100) * v('nLinhas')) / 10000;
    const pesoTotal = v('taxaAlvo') * area * 1000;
    const pesoPorLinha = v('nLinhas') > 0 ? pesoTotal / v('nLinhas') : 0;
    return { total: pesoTotal, porLinha: pesoPorLinha, area };
  }

  if (tipo === 'distribuidor_solido') {
    const dist = (v('velocidade') * v('tempoColeta')) / 3.6;
    const area = (dist * v('larguraAplicacao')) / 10000;
    const pesoTotal = v('taxaAlvo') * area * 1000;
    return { total: pesoTotal, porLinha: null, area };
  }

  if (tipo === 'jato_dirigido') {
    const dist = (v('velocidade') * v('tempoColeta')) / 3.6;
    const nLinhas = v('nLinhas') || 1;
    const area = (dist * (v('espacamentoLinhas') / 100) * nLinhas) / 10000;
    const volTotal = v('taxaAlvo') * area * 1000;
    const volPorLinha = nLinhas > 0 ? volTotal / nLinhas : volTotal;
    return { total: volTotal, porLinha: volPorLinha, area };
  }

  return { total: 0, porLinha: 0, area: 0 };
}

export function calcularTaxaObtida(tipo, inputs, obtido, esperado) {
  const area = esperado.area;
  if (area <= 0) return { taxaObtida: 0, desvio: 0 };

  const taxaAlvo = parseFloat(inputs.taxaAlvo) || 0;
  let taxaObtida = 0;

  if (tipo === 'jato_dirigido') {
    taxaObtida = obtido / 1000 / area;
  } else {
    taxaObtida = obtido / 1000 / area;
  }

  const desvio = taxaAlvo > 0 ? ((taxaObtida - taxaAlvo) / taxaAlvo) * 100 : 0;
  return { taxaObtida, desvio };
}

export function calcularTaxaObtidaLinhaALinha(tipo, inputs, obtidosPorLinha, esperado) {
  const area = esperado.area;
  const nLinhas = obtidosPorLinha.length;
  if (area <= 0 || nLinhas === 0) return { taxaObtida: 0, desvio: 0, resultados: [] };

  const taxaAlvo = parseFloat(inputs.taxaAlvo) || 0;
  const areaLinha = area / nLinhas;

  const resultados = obtidosPorLinha.map((obtido, i) => {
    const taxa = parseFloat(obtido) / 1000 / areaLinha;
    const desvio = taxaAlvo > 0 ? ((taxa - taxaAlvo) / taxaAlvo) * 100 : 0;
    return { linha: i + 1, obtido: parseFloat(obtido), taxa, desvio };
  });

  const taxaMedia = resultados.reduce((s, r) => s + r.taxa, 0) / nLinhas;
  const desvioMedio = taxaAlvo > 0 ? ((taxaMedia - taxaAlvo) / taxaAlvo) * 100 : 0;
  const desvioMax = Math.max(...resultados.map((r) => r.desvio));
  const desvioMin = Math.min(...resultados.map((r) => r.desvio));

  return { taxaObtida: taxaMedia, desvio: desvioMedio, desvioMax, desvioMin, resultados };
}

export function textoAjuste(desvio) {
  const abs = Math.abs(desvio).toFixed(1);
  if (Math.abs(desvio) < 1) return 'Equipamento calibrado — sem ajuste necessário';
  if (desvio > 0) return `Reduzir ${abs}% na dosagem`;
  return `Aumentar ${abs}% na dosagem`;
}

export function corDesvio(desvio) {
  const abs = Math.abs(desvio);
  if (abs <= 5) return 'success';
  if (abs <= 10) return 'warning';
  return 'danger';
}
