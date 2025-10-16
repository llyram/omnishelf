import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ title }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 50, paddingBottom: 16, backgroundColor: '#070707', alignItems: 'center' },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' }
});
