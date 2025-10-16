import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import Header from '../components/Header';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header title="Omnishelf" />
      <View style={styles.content}>
        <Text style={styles.h1}>Welcome to Omnishelf</Text>
        <Text style={styles.p}>A unified view of your movies, shows, books, music, and games.</Text>
        <Button title="Manage Integrations" onPress={() => navigation.navigate('Integrations')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, alignItems: 'center' },
  h1: { fontSize: 24, fontWeight: '600', marginBottom: 8 },
  p: { fontSize: 16, color: '#444', marginBottom: 20, textAlign: 'center' }
});
