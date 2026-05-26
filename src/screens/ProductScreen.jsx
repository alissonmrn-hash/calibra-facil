import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Header from '../components/Header';
import StepIndicator from '../components/StepIndicator';
import { Colors } from '../constants/colors';

export default function ProductScreen({ route, navigation }) {
  const { farmInfo, localizacao, calibrationType } = route.params;
  const [produto, setProduto] = useState('');

  function avancar() {
    if (!produto.trim()) {
      Alert.alert('Informe o produto', 'Digite o nome do produto que será calibrado.');
      return;
    }
    navigation.navigate('CalibrationInputs', {
      farmInfo,
      localizacao,
      calibrationType,
      produto: produto.trim(),
    });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header title="Produto" onBack={() => navigation.goBack()} />
      <StepIndicator current={2} total={6} label="Passo 3 de 6 — Produto a Calibrar" />
      <View style={styles.container}>
        <View style={styles.infoBox}>
          <MaterialIcons name="info-outline" size={18} color={Colors.primary} />
          <Text style={styles.infoText}>
            Tipo: <Text style={{ fontWeight: 'bold' }}>{calibrationType.label}</Text>
            {'  '}|{'  '}
            Equipamento: <Text style={{ fontWeight: 'bold' }}>{calibrationType.equipment}</Text>
          </Text>
        </View>

        <Text style={styles.label}>Produto / Insumo <Text style={{ color: Colors.danger }}>*</Text></Text>
        <Text style={styles.hint}>Ex: MAP, Ureia, Calcário Dolomítico, Calda de Soja…</Text>
        <TextInput
          style={styles.input}
          value={produto}
          onChangeText={setProduto}
          placeholder="Digite o nome do produto"
          placeholderTextColor={Colors.textLight}
          autoCapitalize="words"
          autoFocus
          returnKeyType="done"
          onSubmitEditing={avancar}
        />

        <TouchableOpacity style={styles.btnAvancar} onPress={avancar}>
          <Text style={styles.btnAvancarText}>Próximo</Text>
          <MaterialIcons name="arrow-forward" size={20} color={Colors.black} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, padding: 16 },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF8E1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  infoText: { flex: 1, fontSize: 12, color: Colors.gray },
  label: { fontSize: 14, fontWeight: '700', color: Colors.gray, marginBottom: 4 },
  hint: { fontSize: 12, color: Colors.textLight, marginBottom: 10 },
  input: {
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 24,
  },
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
