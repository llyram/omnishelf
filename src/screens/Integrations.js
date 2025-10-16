import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Header from '../components/Header';

const SERVICES = [
  { id: 'spotify', name: 'Spotify' },
  { id: 'letterboxd', name: 'Letterboxd' },
  { id: 'imdb', name: 'IMDb' },
  { id: 'goodreads', name: 'Goodreads' },
  { id: 'steam', name: 'Steam' }
];

export default function IntegrationsScreen() {
  return (
    <View style={styles.container}>
      <Header title="Integrations" />
      <View style={styles.content}>
        <Text style={styles.p}>Connect services to aggregate your media activity.</Text>
        <FlatList
          data={SERVICES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.row} onPress={() => {}}>
              <Text style={styles.rowText}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  p: { fontSize: 16, marginBottom: 12 },
  row: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  rowText: { fontSize: 16 }
});
