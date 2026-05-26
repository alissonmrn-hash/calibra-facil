import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Header from '../components/Header';
import StepIndicator from '../components/StepIndicator';
import InputField from '../components/InputField';
import { Colors } from '../constants/colors';
import { INPUTS_BY_TYPE } from '../constants/calibrationData';
import { calcularResultadoEsperado } from '../utils/calculations';

export default function CalibrationInputsScreen({ route, navigation }) {
  const { farmInfo, localizacao, calibrationType, produto } = route.params;
  const fields = INPUTS_BY_TYPE[calibrationType.id] || [];
  const [values, setValues] = useState({});

  function set(key) {
    return (val) => setValues((v) => ({ ...v, [key]: val }));
  }

  function calcular() {
    const missing = fields.filter((f) => !values[f.key] || values[f.key].trim() === '');
    if (missing.length > 0) {
      Alert.alert('Campos obrigatórios', `Preencha: ${missing.map((f) => f.label).join(', ')}`);
      return;
    }
    const esperado = calcularResultadoEsperado(calibrationType.id, values);
    if (esperado.total <= 0) {
      Alert.alert('Valores inválidos', 'Verifique os valores informados. O resultado esperado não pode ser zero.');
      return;
    }
    navigation.navigate('ExpectedResult', {
      farmInfo, localizacao, calibrationType, produto, inputs: values, esperado,
    });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header title="Parâmetros" subtitle={`${calibrationType.label} — ${produto}`} onBack={() => navigation.goBack()} />
      <StepIndicator current={3} total={6} label="Passo 4 de 6 — Dados da Calibração" />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.tipBox}>
          <MaterialIcons name="lightbulb" size={16} color={Colors.primary} />
          <Text style={styles.tipText}>Informe todos os dados da operação. As unidades estão indicadas em cada campo.</Text>
        </View>
        {fields.map((field) => (
          <InputField
            key={field.key}
            label={field.label}
            unit={field.unit}
            value={values[field.key] || ''}
            onChangeText={set(field.key)}
            keyboardType={field.keyboardType}
          />
        ))}
        <TouchableOpacity style={styles.btnCalc} onPress={calcular}>
          <MaterialIcons name="calculate" size={22} color={Colors.black} />
          <Text style={styles.btnCalcText}>Calcular Resultado Esperado</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16 },
  tipBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FFF8E1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  tipText: { flex: 1, fontSize: 12, color: Colors.gray },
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
