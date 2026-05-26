import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Header from '../components/Header';
import ResultCard from '../components/ResultCard';
import { Colors } from '../constants/colors';
import { salvarCalibracao } from '../utils/storage';
import { gerarECompartilharPDF } from '../utils/pdfGenerator';
import { textoAjuste, corDesvio } from '../utils/calculations';
import { CALIBRATION_TYPES } from '../constants/calibrationData';

function fmt(n, dec = 2) {
  if (n === null || n === undefined || isNaN(n)) return '—';
  return Number(n).toFixed(dec).replace('.', ',');
}

export default function FinalResultScreen({ route, navigation }) {
  const { farmInfo, localizacao, calibrationType, produto, inputs, esperado, resultado, linhaALinha, readOnly } = route.params;
  const [salvando, setSalvando] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [salvo, setSalvo] = useState(readOnly);

  const tipo = typeof calibrationType === 'string'
    ? CALIBRATION_TYPES.find((t) => t.id === calibrationType)
    : calibrationType;

  const desvio = resultado?.desvio ?? 0;
  const variant = corDesvio(desvio);
  const ajuste = textoAjuste(desvio);
  const unit = tipo?.unit || 'kg/ha';
  const collUnit = tipo?.collectionUnit || 'g';

  async function salvar() {
    setSalvando(true);
    try {
      await salvarCalibracao({
        farmInfo, localizacao,
        calibrationType: tipo?.id,
        produto, inputs, esperado, resultado, linhaALinha,
      });
      setSalvo(true);
      Alert.alert('Salvo', 'Calibração registrada no histórico.');
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a calibração.');
    }
    setSalvando(false);
  }

  async function gerarPDF() {
    setPdfLoading(true);
    try {
      await gerarECompartilharPDF({ farmInfo, tipo, produto, inputs, esperado, resultado, linhaALinha, localizacao });
    } catch (e) {
      Alert.alert('Erro ao gerar PDF', e.message || 'Tente novamente.');
    }
    setPdfLoading(false);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header title="Resultado Final" subtitle={`${tipo?.label} — ${produto}`} onBack={readOnly ? () => navigation.goBack() : null} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Taxa Obtida</Text>
          <Text style={styles.summaryValue}>{fmt(resultado?.taxaObtida)} <Text style={styles.summaryUnit}>{unit}</Text></Text>
          <Text style={styles.summaryAlvo}>Taxa alvo: {fmt(inputs?.taxaAlvo)} {unit}</Text>
        </View>

        <ResultCard
          variant={variant}
          title="Desvio"
          value={`${desvio >= 0 ? '+' : ''}${fmt(desvio)}%`}
          sublabel={ajuste}
          note={Math.abs(desvio) <= 5 ? 'Dentro da faixa aceitável (≤5%)' : Math.abs(desvio) <= 10 ? 'Ajuste recomendado (5–10%)' : 'Ajuste necessário (>10%)'}
        />

        {linhaALinha && resultado?.resultados?.length > 0 && (
          <View style={styles.linhasCard}>
            <Text style={styles.linhasTitle}>Detalhamento por Linha</Text>
            <View style={styles.linhasTable}>
              <View style={[styles.linhasRow, styles.linhasHeader]}>
                <Text style={[styles.linhasCell, styles.linhasCellHeader, { flex: 0.5 }]}>#</Text>
                <Text style={[styles.linhasCell, styles.linhasCellHeader]}>Obtido</Text>
                <Text style={[styles.linhasCell, styles.linhasCellHeader]}>Taxa</Text>
                <Text style={[styles.linhasCell, styles.linhasCellHeader]}>Desvio</Text>
              </View>
              {resultado.resultados.map((r) => (
                <View key={r.linha} style={styles.linhasRow}>
                  <Text style={[styles.linhasCell, { flex: 0.5, fontWeight: 'bold' }]}>{r.linha}</Text>
                  <Text style={styles.linhasCell}>{fmt(r.obtido)} {collUnit}</Text>
                  <Text style={styles.linhasCell}>{fmt(r.taxa)} {unit}</Text>
                  <Text style={[styles.linhasCell, {
                    color: Math.abs(r.desvio) <= 5 ? Colors.success : Math.abs(r.desvio) <= 10 ? Colors.warning : Colors.danger,
                    fontWeight: 'bold',
                  }]}>
                    {r.desvio >= 0 ? '+' : ''}{fmt(r.desvio)}%
                  </Text>
                </View>
              ))}
            </View>
            {resultado.desvioMax !== undefined && (
              <Text style={styles.linhasStat}>
                Máx: {resultado.desvioMax >= 0 ? '+' : ''}{fmt(resultado.desvioMax)}%{'  '}|{'  '}
                Mín: {resultado.desvioMin >= 0 ? '+' : ''}{fmt(resultado.desvioMin)}%
              </Text>
            )}
          </View>
        )}

        {!salvo && (
          <TouchableOpacity style={[styles.btn, styles.btnSalvar]} onPress={salvar} disabled={salvando}>
            {salvando ? <ActivityIndicator size="small" color={Colors.black} /> : <MaterialIcons name="save" size={20} color={Colors.black} />}
            <Text style={styles.btnText}>Salvar no Histórico</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={[styles.btn, styles.btnPDF]} onPress={gerarPDF} disabled={pdfLoading}>
          {pdfLoading ? <ActivityIndicator size="small" color={Colors.white} /> : <MaterialIcons name="picture-as-pdf" size={20} color={Colors.white} />}
          <Text style={[styles.btnText, { color: Colors.white }]}>Gerar e Compartilhar PDF</Text>
        </TouchableOpacity>

        {!readOnly && (
          <TouchableOpacity style={styles.btnNova} onPress={() => navigation.navigate('Home')}>
            <MaterialIcons name="add-circle-outline" size={18} color={Colors.primary} />
            <Text style={styles.btnNovaText}>Nova Calibração</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16 },
  summaryCard: {
    backgroundColor: Colors.black,
    borderRadius: 14,
    padding: 22,
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  summaryTitle: { color: Colors.primary, fontSize: 13, fontWeight: '600', marginBottom: 6 },
  summaryValue: { fontSize: 44, fontWeight: 'bold', color: Colors.white },
  summaryUnit: { fontSize: 20, fontWeight: 'normal', color: Colors.primary },
  summaryAlvo: { color: Colors.gray, fontSize: 12, marginTop: 6 },
  linhasCard: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  linhasTitle: { fontSize: 13, fontWeight: '700', color: Colors.gray, marginBottom: 10 },
  linhasTable: { borderRadius: 6, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  linhasRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.border },
  linhasHeader: { backgroundColor: Colors.primary },
  linhasCell: { flex: 1, padding: 6, fontSize: 11, color: Colors.black, textAlign: 'center' },
  linhasCellHeader: { fontWeight: 'bold', color: Colors.black },
  linhasStat: { fontSize: 11, color: Colors.gray, textAlign: 'center', marginTop: 8, fontStyle: 'italic' },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    paddingVertical: 14,
    gap: 8,
    marginBottom: 10,
  },
  btnSalvar: { backgroundColor: Colors.primary },
  btnPDF: { backgroundColor: Colors.gray },
  btnText: { fontSize: 15, fontWeight: 'bold', color: Colors.black },
  btnNova: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
  },
  btnNovaText: { fontSize: 14, color: Colors.primary, fontWeight: '600' },
});
