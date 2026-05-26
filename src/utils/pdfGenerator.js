import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { textoAjuste } from './calculations';

function formatNum(n, dec = 2) {
  if (n === null || n === undefined || isNaN(n)) return '—';
  return Number(n).toFixed(dec).replace('.', ',');
}

function desvioStyle(desvio) {
  const abs = Math.abs(desvio);
  if (abs <= 5) return 'color:#2E7D32;font-weight:bold';
  if (abs <= 10) return 'color:#E65100;font-weight:bold';
  return 'color:#C62828;font-weight:bold';
}

function linhasTable(resultados, collectionUnit) {
  if (!resultados || resultados.length === 0) return '';
  const unit = collectionUnit === 'g' ? 'kg/ha' : 'l/ha';
  const rows = resultados.map(
    (r) => `<tr>
      <td>${r.linha}</td>
      <td>${formatNum(r.obtido)} ${collectionUnit}</td>
      <td>${formatNum(r.taxa)} ${unit}</td>
      <td style="${desvioStyle(r.desvio)}">${r.desvio >= 0 ? '+' : ''}${formatNum(r.desvio)}%</td>
    </tr>`
  ).join('');
  return `
    <h3 style="color:#505050;margin-top:20px">Resultados por Linha</h3>
    <table>
      <thead><tr><th>Linha</th><th>Obtido</th><th>Taxa</th><th>Desvio</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

export async function gerarECompartilharPDF(dados) {
  const {
    farmInfo, tipo, produto, inputs, esperado, resultado, linhaALinha, localizacao,
  } = dados;

  const tipo_label = tipo?.label || '';
  const tipo_sub = tipo?.sublabel || '';
  const unit = tipo?.unit || 'kg/ha';
  const collUnit = tipo?.collectionUnit || 'g';
  const desvio = resultado?.desvio ?? 0;
  const ajuste = textoAjuste(desvio);

  const inputRows = Object.entries(inputs)
    .filter(([k]) => k !== 'nLinhas' || tipo?.hasLines)
    .map(([k, v]) => {
      const labels = {
        taxaAlvo: `Taxa Alvo (${unit})`,
        distanciaColeta: 'Distância da Coleta (m)',
        espacamentoLinhas: 'Espaçamento entre Linhas (cm)',
        nLinhas: 'Nº de Linhas',
        tempoColeta: 'Tempo de Coleta (s)',
        larguraAplicacao: 'Largura de Aplicação (m)',
        velocidade: 'Velocidade (km/h)',
      };
      return `<tr><td>${labels[k] || k}</td><td>${v}</td></tr>`;
    }).join('');

  const geo = localizacao
    ? `<tr><td>Localização</td><td>${localizacao.latitude.toFixed(6)}, ${localizacao.longitude.toFixed(6)}</td></tr>`
    : '';

  const linhasHTML = linhaALinha
    ? linhasTable(resultado?.resultados, collUnit)
    : '';

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"/>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: Arial, sans-serif; font-size:12px; color:#333; padding:20px; }
  .header { display:flex; align-items:center; border-bottom:3px solid #FDB913; padding-bottom:12px; margin-bottom:16px; }
  .header-text { margin-left:16px; }
  .header-text h1 { font-size:18px; color:#000; }
  .header-text p { font-size:11px; color:#505050; }
  h2 { font-size:13px; color:#000; margin:14px 0 6px; border-left:4px solid #FDB913; padding-left:8px; }
  h3 { font-size:12px; }
  table { width:100%; border-collapse:collapse; margin-bottom:10px; }
  th { background:#FDB913; color:#000; padding:6px 8px; text-align:left; font-size:11px; }
  td { padding:5px 8px; border-bottom:1px solid #eee; font-size:11px; }
  tr:nth-child(even) td { background:#FAFAFA; }
  .resultado-box { border:2px solid #FDB913; border-radius:6px; padding:12px; margin:12px 0; }
  .taxa { font-size:22px; font-weight:bold; color:#000; }
  .desvio { font-size:15px; margin-top:4px; }
  .ajuste { font-size:13px; margin-top:8px; background:#FFF8E1; padding:8px; border-radius:4px; }
  .footer { margin-top:20px; border-top:2px solid #FDB913; padding-top:10px; text-align:center; color:#505050; font-size:10px; }
  img.logo { height:50px; }
</style>
</head>
<body>
<div class="header">
  <div class="header-text">
    <h1>Relatório de Calibração</h1>
    <p>Calibra Fácil — Águia Agricultura Inteligente</p>
  </div>
</div>

<h2>Identificação</h2>
<table>
  <tr><td><b>Fazenda</b></td><td>${farmInfo.fazenda || '—'}</td><td><b>Produtor/Cliente</b></td><td>${farmInfo.produtor || '—'}</td></tr>
  <tr><td><b>Talhão</b></td><td>${farmInfo.talhao || '—'}</td><td><b>Cultura</b></td><td>${farmInfo.cultura || '—'}</td></tr>
  <tr><td><b>Município</b></td><td>${farmInfo.municipio || '—'}</td><td><b>UF</b></td><td>${farmInfo.uf || '—'}</td></tr>
  <tr><td><b>Data</b></td><td>${farmInfo.data || '—'}</td><td><b>Responsável Fazenda</b></td><td>${farmInfo.responsavelFazenda || '—'}</td></tr>
  <tr><td><b>Responsável Águia</b></td><td colspan="3">${farmInfo.responsavelAguia || '—'}</td></tr>
  ${geo}
</table>

<h2>Calibração</h2>
<table>
  <tr><td><b>Tipo</b></td><td>${tipo_label}</td><td><b>Equipamento</b></td><td>${tipo_sub}</td></tr>
  <tr><td><b>Produto</b></td><td colspan="3">${produto || '—'}</td></tr>
</table>

<h2>Parâmetros de Entrada</h2>
<table><thead><tr><th>Parâmetro</th><th>Valor</th></tr></thead><tbody>${inputRows}</tbody></table>

<h2>Resultado da Calibração</h2>
<div class="resultado-box">
  <div>Resultado esperado: <b>${formatNum(esperado?.total)} ${collUnit}</b></div>
  <div style="margin-top:6px">
    <span class="taxa">${formatNum(resultado?.taxaObtida)} ${unit}</span>
    <span style="color:#505050;font-size:12px"> obtidos</span>
  </div>
  <div class="desvio" style="${desvioStyle(desvio)}">
    Desvio: ${desvio >= 0 ? '+' : ''}${formatNum(desvio)}%
  </div>
  <div class="ajuste">&#9654; ${ajuste}</div>
</div>

${linhasHTML}

<div class="footer">
  Gerado em ${new Date().toLocaleString('pt-BR')} &bull; Águia Agricultura Inteligente
</div>
</body>
</html>`;

  const { uri } = await Print.printToFileAsync({ html, base64: false });
  await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: 'Compartilhar Relatório' });
}
