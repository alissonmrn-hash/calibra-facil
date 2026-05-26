import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

export default function SelectCard({ label, sublabel, description, icon, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, selected && styles.cardSelected]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={[styles.iconBox, selected && styles.iconBoxSelected]}>
        <MaterialIcons name={icon || 'settings'} size={28} color={selected ? Colors.black : Colors.gray} />
      </View>
      <View style={styles.textArea}>
        <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
        {sublabel ? <Text style={[styles.sublabel, selected && styles.sublabelSelected]}>{sublabel}</Text> : null}
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      {selected && (
        <MaterialIcons name="check-circle" size={22} color={Colors.primary} style={styles.check} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  cardSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF8E1',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconBoxSelected: {
    backgroundColor: Colors.primary,
  },
  textArea: {
    flex: 1,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Colors.black,
  },
  labelSelected: {
    color: Colors.black,
  },
  sublabel: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 1,
  },
  sublabelSelected: {
    color: Colors.gray,
  },
  description: {
    fontSize: 11,
    color: Colors.textLight,
    marginTop: 3,
  },
  check: {
    marginLeft: 8,
  },
});
