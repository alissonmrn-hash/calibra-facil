import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import Header from '../components/Header';
import StepIndicator from '../components/StepIndicator';
import { Colors } from '../constants/colors';
import { UF_LIST } from '../constants/calibrationData';

function Field({ label, value, onChangeText, placeholder, required, autoCapitalize = 'words' }) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}{required ? <Text style={{ color: Colors.danger }}> *</Text> : ''}</Text>
      <TextInput
        style={styles.fieldInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || ''}
        placeholderTextColor={Colors.textLight}
        autoCapitalize={autoCapitalize}
      />
    </View>
  );
}

export default function FarmInfoScreen({ navigation }) {
  const today = new Date().toLocaleDateString('pt-BR');
  const [form, setForm] = useState({
    fazenda: '',
    produtor: '',
    talhao: '',
    municipio: '',
    uf: '',
    data: today,
    responsavelAguia: '',
    responsavelFazenda: '',
    cultura: '',
  });
  const [localizacao, setLocalizacao] = useState(null);
  const [buscandoGeo, setBuscandoGeo] = useState(false);

  function set(key) {
    return (val) => setForm((f) => ({ ...f, [key]: val }));
  }

  async function buscarLocalizacao() {
    setBuscandoGeo(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'A geolocalização não será incluída no relatório.');
        setBuscandoGeo(false);
        return;
      }
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setLocalizacao({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
    } catch {
      Alert.alert('Erro', 'Não foi possível obter a localização.');
    }
    setBuscandoGeo(false);
  }

  function avancar() {
    if (!form.fazenda.trim() || !form.produtor.trim() || !form.municipio.trim() || !form.uf.trim() || !form.cultura.trim() || !form.responsavelAguia.trim()) {
      Alert.alert('Campos obrigatórios', 'Preencha: Fazenda, Produtor, Município, UF, Cultura e Responsável Águia.');
      return;
    }
    navigation.navigate('CalibrationType', { farmInfo: form, localizacao });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header title="Calibra Fácil" subtitle="Informações da Fazenda" />
      <StepIndicator current={0} total={6} label="Passo 1 de 6 — Identificação" />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Field label="Fazenda" value={form.fazenda} onChangeText={set('fazenda')} required />
        <Field label="Produtor / Cliente" value={form.produtor} onChangeText={set('produtor')} required />
        <Field label="Talhão" value={form.talhao} onChangeText={set('talhao')} placeholder="Opcional" />
        <Field label="Município" value={form.municipio} onChangeText={set('municipio')} required />

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>UF <Text style={{ color: Colors.danger }}>*</Text></Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.ufRow}>
            {UF_LIST.map((uf) => (
              <TouchableOpacity
                key={uf}
                style={[styles.ufChip, form.uf === uf && styles.ufChipSelected]}
                onPress={() => set('uf')(uf)}
              >
                <Text style={[styles.ufChipText, form.uf === uf && styles.ufChipTextSelected]}>{uf}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Field label="Data" value={form.data} onChangeText={set('data')} placeholder="DD/MM/AAAA" required autoCapitalize="none" />
        <Field label="Responsável Águia" value={form.responsavelAguia} onChangeText={set('responsavelAguia')} required />
        <Field label="Responsável Fazenda" value={form.responsavelFazenda} onChangeText={set('responsavelFazenda')} placeholder="Opcional" />
        <Field label="Cultura" value={form.cultura} onChangeText={set('cultura')} required />

        <TouchableOpacity style={styles.geoBtn} onPress={buscarLocalizacao} disabled={buscandoGeo}>
          <MaterialIcons name={localizacao ? 'location-on' : 'location-off'} size={20} color={localizacao ? Colors.success : Colors.gray} />
          <Text style={[styles.geoBtnText, localizacao && { color: Colors.success }]}>
            {buscandoGeo ? 'Obtendo localização...' : localizacao ? `GPS: ${localizacao.latitude.toFixed(4)}, ${localizacao.longitude.toFixed(4)}` : 'Capturar Geolocalização (opcional)'}
          </Text>
        </TouchableOpacity>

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
  fieldWrap: { marginBottom: 14 },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: Colors.gray, marginBottom: 5 },
  fieldInput: {
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: Colors.black,
  },
  ufRow: { flexDirection: 'row', marginTop: 2 },
  ufChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 6,
    backgroundColor: Colors.white,
  },
  ufChipSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  ufChipText: { fontSize: 12, color: Colors.gray },
  ufChipTextSelected: { color: Colors.black, fontWeight: 'bold' },
  geoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  geoBtnText: { fontSize: 13, color: Colors.gray },
  btnAvancar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    gap: 8,
    marginBottom: 10,
  },
  btnAvancarText: { fontSize: 16, fontWeight: 'bold', color: Colors.black },
});
