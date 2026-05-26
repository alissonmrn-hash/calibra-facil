import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Header from '../components/Header';
import StepIndicator from '../components/StepIndicator';
import SelectCard from '../components/SelectCard';
import { Colors } from '../constants/colors';
import { CALIBRATION_TYPES } from '../constants/calibrationData';

export default function CalibrationTypeScreen({ route, navigation }) {
  const { farmInfo, localizacao } = route.params;
  const [selected, setSelected] = useState(null);

  function avancar() {
    if (!selected) {
      Alert.alert('Selecione o tipo', 'Escolha o tipo de calibração para continuar.');
      return;
    }
    navigation.navigate('Product', { farmInfo, localizacao, calibrationType: selected });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header title="Tipo de Calibração" onBack={() => navigation.goBack()} />
      <StepIndicator current={1} total={6} label="Passo 2 de 6 — Tipo de Calibração" />
      <ScrollView contentContainerStyle={styles.scroll}>
        {CALIBRATION_TYPES.map((tipo) => (
          <SelectCard
            key={tipo.id}
            label={tipo.label}
            sublabel={tipo.sublabel}
            description={tipo.description}
            icon={tipo.icon}
            selected={selected?.id === tipo.id}
            onPress={() => setSelected(tipo)}
          />
        ))}
        <TouchableOpacity style={styles.btnAvancar} onPress={avancar}>
          <Text style={styles.btnAvancarText}>Próximo</Text>
          <MaterialIcons name="arrow-forward" size={20} color={Colors.black} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16 },
  btnAvancar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    gap: 8,
    marginTop: 8,
  },
  btnAvancarText: { fontSize: 16, fontWeight: 'bold', color: Colors.black },
});
