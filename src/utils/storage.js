import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@calibra_facil_historico';

export async function salvarCalibracao(calibracao) {
  const lista = await listarCalibracoes();
  const nova = { ...calibracao, id: Date.now().toString(), criadoEm: new Date().toISOString() };
  await AsyncStorage.setItem(KEY, JSON.stringify([nova, ...lista]));
  return nova;
}

export async function listarCalibracoes() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function deletarCalibracao(id) {
  const lista = await listarCalibracoes();
  await AsyncStorage.setItem(KEY, JSON.stringify(lista.filter((c) => c.id !== id)));
}
