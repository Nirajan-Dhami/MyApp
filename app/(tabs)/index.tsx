import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ProductCard';

export default function HomeScreen() {
  const { listings } = useApp();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? listings.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
    : listings;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.logo}>MarketX</Text>
      </View>
      <View style={styles.searchWrapper}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search items..."
          placeholderTextColor={Colors.text.secondary}
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => router.push(`/product/${item.id}` as any)} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No items found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  header: { paddingHorizontal: Spacing.md, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  logo: { color: Colors.accent.cyan, fontSize: FontSizes.title, fontWeight: FontWeights.bold, letterSpacing: 1.5 },
  searchWrapper: { marginHorizontal: Spacing.md, marginBottom: Spacing.sm },
  searchInput: {
    backgroundColor: Colors.bg.card, color: Colors.text.primary,
    borderRadius: Radius.button, paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm, fontSize: FontSizes.body,
    borderWidth: 1, borderColor: Colors.border.subtle,
  },
  grid: { paddingHorizontal: Spacing.sm, paddingBottom: Spacing.xl },
  empty: { flex: 1, alignItems: 'center', paddingTop: Spacing.xl },
  emptyText: { color: Colors.text.secondary, fontSize: FontSizes.body },
});
