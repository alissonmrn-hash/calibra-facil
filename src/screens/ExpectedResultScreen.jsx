import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Header from '../components/Header';
import StepIndicator from '../components/StepIndicator';
import { Colors } from '../constants/colors';

function fmt(n) {
  if (!n && n !== 0) return '—';
  return Number(n).toFixed(2).replace('.', ',');
}

export default function ExpectedResultScreen({ route, navigation }) {
  const { farmInfo, localizacao, calibrationType, produto, inputs, esperado } = route.params;
  const collUnit = calibrationType.collectionUnit;
  const hasLines = calibrationType.hasLines && parseInt(inputs.nLinhas) > 1;
  const [modoLinha, setModoLinha] = useState(false);

  function avancar() {
    navigation.navigate('CollectionInput', {
      farmInfo, localizacao, calibrationType, produto, inputs, esperado, linhaALinha: modoLinha,
    });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header title="Resultado Esperado" onBack={() => navigation.goBack()} />
      <StepIndicator current={4} total={6} label="Passo 5 de 6 — Coletar Amostra" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.mainCard}>
          <Text style={styles.mainLabel}>
            {collUnit === 'g' ? 'Peso esperado na coleta' : 'Volume esperado na coleta'}
          </Text>
          <Text style={styles.mainValue}>{fmt(esperado.total)} <Text style={styles.mainUnit}>{collUnit}</Text></Text>
          <Text style={styles.mainSub}>considerando todos os parâmetros informados</Text>
        </View>

        {hasLines && esperado.porLinha > 0 && (
          <View style={styles.linhaBox}>
            <Text style={styles.linhaLabel}>Por linha: {fmt(esperado.porLinha)} {collUnit}</Text>
            <Text style={styles.linhaHint}>({inputs.nLinhas} linhas × {fmt(esperado.porLinha)} {collUnit})</Text>
          </View>
        )}

        <View style={styles.instrBox}>
          <MaterialIcons name="directions-walk" size={20} color={Colors.primary} />
          <Text style={styles.instrText}>
            Realize a coleta conforme os parâmetros informados e registre o valor obtido na próxima etapa.
          </Text>
        </View>

        {hasLines && (
          <View style={styles.modoBox}>
            <Text style={styles.modoTitle}>Modo de coleta</Text>
            <TouchableOpacity style={[styles.modoOpt, !modoLinha && styles.modoOptSelected]} onPress={() => setModoLinha(false)}>
              <MaterialIcons name={!modoLinha ? 'radio-button-checked' : 'radio-button-unchecked'} size={20} color={!modoLinha ? Colors.primary : Colors.gray} />
              <View style={styles.modoTextWrap}>
                <Text style={styles.modoOptTitle}>Coleta Total</Text>
                <Text style={styles.modoOptDesc}>Pesar o total de todas as linhas juntas</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modoOpt, modoLinha && styles.modoOptSelected]} onPress={() => setModoLinha(true)}>
              <MaterialIcons name={modoLinha ? 'radio-button-checked' : 'radio-button-unchecked'} size={20} color={modoLinha ? Colors.primary : Colors.gray} />
              <View style={styles.modoTextWrap}>
                <Text style={styles.modoOptTitle}>Linha a Linha</Text>
                <Text style={styles.modoOptDesc}>Registrar peso/volume de cada linha individualmente</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity style={styles.btnAvancar} onPress={avancar}>
          <Text style={styles.btnAvancarText}>Registrar Coleta</Text>
          <MaterialIcons name="arrow-forward" size={20} color={Colors.black} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16 },
  mainCard: {
    backgroundColor: Colors.black,
    borderRadius: 14,
    padding: 22,
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  mainLabel: { color: Colors.primary, fontSize: 13, fontWeight: '600', marginBottom: 8 },
  mainValue: { fontSize: 48, fontWeight: 'bold', color: Colors.white },
  mainUnit: { fontSize: 22, fontWeight: 'normal', color: Colors.primary },
  mainSub: { color: Colors.gray, fontSize: 11, marginTop: 6, textAlign: 'center' },
  linhaBox: {
    backgroundColor: '#FFF8E1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
  },
  linhaLabel: { fontSize: 14, fontWeight: '700', color: Colors.black },
  linhaHint: { fontSize: 11, color: Colors.gray, marginTop: 2 },
  instrBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  instrText: { flex: 1, fontSize: 13, color: Colors.gray, lineHeight: 19 },
  modoBox: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modoTitle: { fontSize: 13, fontWeight: '700', color: Colors.gray, marginBottom: 10 },
  modoOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
  },
  modoOptSelected: { borderColor: Colors.primary, backgroundColor: '#FFF8E1' },
  modoTextWrap: { flex: 1 },
  modoOptTitle: { fontSize: 13, fontWeight: '700', color: Colors.black },
  modoOptDesc: { fontSize: 11, color: Colors.gray, marginTop: 1 },
  btnAvancar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    gap: 8,
  },
  btnAvancarText: { fontSize: 16, fontWeight: 'bold', color: Colors.black },
});
