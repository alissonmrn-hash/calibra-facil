import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Header from '../components/Header';
import StepIndicator from '../components/StepIndicator';
import InputField from '../components/InputField';
import { Colors } from '../constants/colors';
import { calcularTaxaObtida, calcularTaxaObtidaLinhaALinha } from '../utils/calculations';

function fmt(n) {
  return Number(n).toFixed(2).replace('.', ',');
}

export default function CollectionInputScreen({ route, navigation }) {
  const { farmInfo, localizacao, calibrationType, produto, inputs, esperado, linhaALinha } = route.params;
  const collUnit = calibrationType.collectionUnit;
  const nLinhas = parseInt(inputs.nLinhas) || 1;

  const [totalObtido, setTotalObtido] = useState('');
  const [linhasObtidas, setLinhasObtidas] = useState(Array(nLinhas).fill(''));

  function setLinha(i, val) {
    setLinhasObtidas((prev) => {
      const next = [...prev];
      next[i] = val;
      return next;
    });
  }

  function calcular() {
    let resultado;
    if (linhaALinha) {
      const vazios = linhasObtidas.some((v) => !v || v.trim() === '');
      if (vazios) {
        Alert.alert('Campos incompletos', 'Preencha o valor obtido em todas as linhas.');
        return;
      }
      resultado = calcularTaxaObtidaLinhaALinha(calibrationType.id, inputs, linhasObtidas, esperado);
    } else {
      if (!totalObtido || totalObtido.trim() === '') {
        Alert.alert('Campo obrigatório', `Informe o ${collUnit === 'g' ? 'peso' : 'volume'} obtido na coleta.`);
        return;
      }
      resultado = calcularTaxaObtida(calibrationType.id, inputs, parseFloat(totalObtido), esperado);
    }

    navigation.navigate('FinalResult', {
      farmInfo, localizacao, calibrationType, produto, inputs, esperado, resultado,
      linhaALinha,
      readOnly: false,
    });
  }

  const esperadoPorLinha = linhaALinha && nLinhas > 0 ? esperado.total / nLinhas : null;

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header title="Resultado da Coleta" onBack={() => navigation.goBack()} />
      <StepIndicator current={5} total={6} label="Passo 6 de 6 — Registrar Coleta" />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.refBox}>
          <Text style={styles.refLabel}>Esperado: <Text style={styles.refValue}>{fmt(esperado.total)} {collUnit}</Text></Text>
        </View>

        {!linhaALinha ? (
          <InputField
            label={`${collUnit === 'g' ? 'Peso' : 'Volume'} obtido na coleta`}
            unit={collUnit}
            value={totalObtido}
            onChangeText={setTotalObtido}
          />
        ) : (
          <>
            <Text style={styles.linhasTitulo}>Registre o valor por linha ({collUnit})</Text>
            {Array.from({ length: nLinhas }).map((_, i) => (
              <View key={i} style={styles.linhaRow}>
                <View style={styles.linhaNumBox}>
                  <Text style={styles.linhaNum}>{i + 1}</Text>
                </View>
                <View style={styles.linhaInputWrap}>
                  <InputField
                    label={`Esperado: ${fmt(esperadoPorLinha)} ${collUnit}`}
                    unit={collUnit}
                    value={linhasObtidas[i]}
                    onChangeText={(v) => setLinha(i, v)}
                  />
                </View>
              </View>
            ))}
          </>
        )}

        <TouchableOpacity style={styles.btnCalc} onPress={calcular}>
          <MaterialIcons name="check-circle" size={22} color={Colors.black} />
          <Text style={styles.btnCalcText}>Calcular Resultado Final</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16 },
  refBox: {
    backgroundColor: Colors.black,
    borderRadius: 8,
    padding: 12,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
  },
  refLabel: { color: Colors.white, fontSize: 13 },
  refValue: { color: Colors.primary, fontWeight: 'bold', fontSize: 15 },
  linhasTitulo: { fontSize: 13, fontWeight: '700', color: Colors.gray, marginBottom: 12 },
  linhaRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4 },
  linhaNumBox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 22,
  },
  linhaNum: { fontSize: 13, fontWeight: 'bold', color: Colors.black },
  linhaInputWrap: { flex: 1 },
  btnCalc: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    gap: 8,
    marginTop: 8,
  },
  btnCalcText: { fontSize: 16, fontWeight: 'bold', color: Colors.black },
});
