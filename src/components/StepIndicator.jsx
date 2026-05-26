import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

export default function StepIndicator({ current, total, label }) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {Array.from({ length: total }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i < current ? styles.dotDone : i === current ? styles.dotActive : styles.dotPending,
            ]}
          />
        ))}
      </View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.black,
    paddingHorizontal: 16,
    paddingBottom: 10,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 28,
    height: 4,
    borderRadius: 2,
  },
  dotDone: { backgroundColor: Colors.primary },
  dotActive: { backgroundColor: Colors.white },
  dotPending: { backgroundColor: Colors.gray },
  label: {
    color: Colors.textLight,
    fontSize: 11,
    marginTop: 4,
  },
});
