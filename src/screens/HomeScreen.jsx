import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList,
  Alert, StatusBar, Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { listarCalibracoes, deletarCalibracao } from '../utils/storage';
import { CALIBRATION_TYPES } from '../constants/calibrationData';

function tipoLabel(id) {
  const t = CALIBRATION_TYPES.find((c) => c.id === id);
  return t ? `${t.label} — ${t.sublabel}` : id;
}

function formatData(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

export default function HomeScreen({ navigation }) {
  const [historico, setHistorico] = useState([]);

  useFocusEffect(
    useCallback(() => {
      listarCalibracoes().then(setHistorico);
    }, [])
  );

  function confirmarDeletar(id) {
    Alert.alert('Excluir calibração', 'Deseja excluir este registro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deletarCalibracao(id);
          setHistorico((prev) => prev.filter((c) => c.id !== id));
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.black} />
      <View style={styles.header}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} resizeMode="contain" />
        <View>
          <Text style={styles.appName}>Calibra Fácil</Text>
          <Text style={styles.appSub}>Águia Agricultura Inteligente</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.btnNova} onPress={() => navigation.navigate('FarmInfo')}>
        <MaterialIcons name="add-circle" size={24} color={Colors.black} />
        <Text style={styles.btnNovaText}>Nova Calibração</Text>
      </TouchableOpacity>

      {historico.length === 0 ? (
        <View style={styles.emptyBox}>
          <MaterialIcons name="content-paste" size={48} color={Colors.border} />
          <Text style={styles.emptyText}>Nenhuma calibração salva.</Text>
          <Text style={styles.emptySubText}>Toque em "Nova Calibração" para começar.</Text>
        </View>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Histórico</Text>
          <FlatList
            data={historico}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate('FinalResult', { calibracao: item, readOnly: true })}
                onLongPress={() => confirmarDeletar(item.id)}
              >
                <View style={styles.cardContent}>
                  <Text style={styles.cardFazenda}>{item.farmInfo?.fazenda || 'Sem fazenda'}</Text>
                  <Text style={styles.cardTipo}>{tipoLabel(item.calibrationType)}</Text>
                  {item.produto && (
                    <Text style={styles.cardProd}>{item.produto}</Text>
                  )}
                  <Text style={styles.cardData}>{formatData(item.criadoEm)}</Text>
                </View>
                <View style={styles.cardRight}>
                  <Text style={[
                    styles.cardDesvio,
                    { color: Math.abs(item.resultado?.desvio ?? 0) <= 5 ? Colors.success : Math.abs(item.resultado?.desvio ?? 0) <= 10 ? Colors.warning : Colors.danger }
                  ]}>
                    {item.resultado?.desvio >= 0 ? '+' : ''}{(item.resultado?.desvio ?? 0).toFixed(1)}%
                  </Text>
                  <MaterialIcons name="chevron-right" size={20} color={Colors.textLight} />
                </View>
              </TouchableOpacity>
            )}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.black,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 3,
    borderBottomColor: Colors.primary,
  },
  logo: { width: 46, height: 46, marginRight: 12 },
  appName: { color: Colors.white, fontSize: 18, fontWeight: 'bold' },
  appSub: { color: Colors.primary, fontSize: 11 },
  btnNova: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    margin: 14,
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  btnNovaText: { fontSize: 16, fontWeight: 'bold', color: Colors.black },
  emptyBox: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyText: { fontSize: 15, color: Colors.gray, marginTop: 12, fontWeight: '600' },
  emptySubText: { fontSize: 12, color: Colors.textLight, marginTop: 4, textAlign: 'center' },
  sectionTitle: { fontSize: 12, fontWeight: '700', color: Colors.textLight, paddingHorizontal: 14, paddingBottom: 6, letterSpacing: 0.5, textTransform: 'uppercase' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: 14,
    marginBottom: 8,
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardContent: { flex: 1 },
  cardFazenda: { fontSize: 14, fontWeight: 'bold', color: Colors.black },
  cardTipo: { fontSize: 12, color: Colors.gray, marginTop: 2 },
  cardProd: { fontSize: 12, color: Colors.primary, marginTop: 1 },
  cardData: { fontSize: 11, color: Colors.textLight, marginTop: 3 },
  cardRight: { alignItems: 'center' },
  cardDesvio: { fontSize: 14, fontWeight: 'bold' },
});
