import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

export default function InputField({ label, unit, value, onChangeText, keyboardType = 'decimal-pad', placeholder }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          placeholder={placeholder || '0'}
          placeholderTextColor={Colors.textLight}
        />
        {unit ? <View style={styles.unitBox}><Text style={styles.unit}>{unit}</Text></View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: Colors.gray,
    fontWeight: '600',
    marginBottom: 5,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: Colors.black,
  },
  unitBox: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 10,
    minWidth: 52,
    alignItems: 'center',
  },
  unit: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.black,
  },
});
