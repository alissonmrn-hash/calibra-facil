import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

const THEME = {
  success: { bg: Colors.successLight, border: Colors.success, text: Colors.success, icon: 'check-circle' },
  warning: { bg: Colors.warningLight, border: Colors.warning, text: Colors.warning, icon: 'warning' },
  danger: { bg: Colors.dangerLight, border: Colors.danger, text: Colors.danger, icon: 'error' },
  info: { bg: '#E3F2FD', border: '#1565C0', text: '#1565C0', icon: 'info' },
};

export default function ResultCard({ variant = 'info', title, value, unit, sublabel, note }) {
  const t = THEME[variant] || THEME.info;
  return (
    <View style={[styles.card, { backgroundColor: t.bg, borderColor: t.border }]}>
      <View style={styles.row}>
        <MaterialIcons name={t.icon} size={24} color={t.text} style={styles.icon} />
        <View style={styles.content}>
          <Text style={[styles.title, { color: t.text }]}>{title}</Text>
          {value !== undefined && (
            <Text style={styles.value}>
              {value}
              {unit ? <Text style={styles.unit}> {unit}</Text> : null}
            </Text>
          )}
          {sublabel ? <Text style={[styles.sublabel, { color: t.text }]}>{sublabel}</Text> : null}
          {note ? <Text style={styles.note}>{note}</Text> : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    borderWidth: 1.5,
    padding: 14,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {
    marginRight: 10,
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  value: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.black,
  },
  unit: {
    fontSize: 14,
    fontWeight: 'normal',
    color: Colors.gray,
  },
  sublabel: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  note: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 4,
    fontStyle: 'italic',
  },
});
