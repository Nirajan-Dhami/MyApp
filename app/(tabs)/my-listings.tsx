import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProductImage } from '../../components/ProductImage';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { Product } from '../../data/mockProducts';

function ListingRow({ item }: { item: Product }) {
  const { removeListing } = useApp();
  return (
    <View style={styles.row}>
      <ProductImage category={item.category} height={80} width={80} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>Nrs. {Math.round(item.price)}</Text>
        <View style={styles.badge}><Text style={styles.badgeText}>{item.category}</Text></View>
      </View>
      <TouchableOpacity style={styles.removeBtn} onPress={() => removeListing(item.id)} activeOpacity={0.8}>
        <Text style={styles.removeBtnText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function MyListingsScreen() {
  const { myListings } = useApp();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Listings</Text>
      </View>
      <FlatList
        data={myListings}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <ListingRow item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyTitle}>No listings yet</Text>
            <Text style={styles.emptySubtitle}>Go to the Sell tab to list your first item.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  header: { paddingHorizontal: Spacing.md, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  heading: { color: Colors.accent.cyan, fontSize: FontSizes.title, fontWeight: FontWeights.bold },
  list: { padding: Spacing.md, paddingBottom: Spacing.xl },
  row: { flexDirection: 'row', backgroundColor: Colors.bg.card, borderRadius: Radius.card, borderWidth: 1, borderColor: Colors.border.subtle, marginBottom: Spacing.sm, overflow: 'hidden', alignItems: 'center' },
  image: { width: 80, height: 80, backgroundColor: Colors.bg.elevated },
  info: { flex: 1, padding: Spacing.sm, gap: Spacing.xs },
  title: { color: Colors.text.primary, fontSize: FontSizes.body, fontWeight: FontWeights.semibold, lineHeight: 18 },
  price: { color: Colors.accent.cyan, fontSize: FontSizes.body, fontWeight: FontWeights.bold },
  badge: { alignSelf: 'flex-start', backgroundColor: Colors.accent.violet, borderRadius: Radius.chip, paddingHorizontal: Spacing.xs + 2, paddingVertical: 2 },
  badgeText: { color: Colors.text.primary, fontSize: 10, fontWeight: FontWeights.semibold },
  removeBtn: { margin: Spacing.sm, backgroundColor: Colors.danger, borderRadius: Radius.button, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs + 2 },
  removeBtnText: { color: Colors.text.primary, fontSize: FontSizes.caption, fontWeight: FontWeights.semibold },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: Spacing.xl * 2, gap: Spacing.sm },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { color: Colors.text.primary, fontSize: FontSizes.heading, fontWeight: FontWeights.semibold },
  emptySubtitle: { color: Colors.text.secondary, fontSize: FontSizes.body, textAlign: 'center', paddingHorizontal: Spacing.xl },
});
