import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { MOCK_USER_NAME } from '../../data/mockProducts';

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {sub && <Text style={styles.statSub}>{sub}</Text>}
    </View>
  );
}

export default function DashboardScreen() {
  const { listings, myListings, cart } = useApp();

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.username}>{MOCK_USER_NAME} 👋</Text>
        </View>

        {/* Stats Grid */}
        <Text style={styles.sectionTitle}>Overview</Text>
        <View style={styles.statsGrid}>
          <StatCard
            label="My Listings"
            value={String(myListings.length)}
            sub="items listed"
          />
          <StatCard
            label="Total Products"
            value={String(listings.length)}
            sub="in marketplace"
          />
          <StatCard
            label="Cart Items"
            value={String(cartItemCount)}
            sub={cartItemCount > 0 ? `Nrs. ${Math.round(cartTotal)} total` : 'empty'}
          />
          <StatCard
            label="Categories"
            value="5"
            sub="Electronics, Books..."
          />
        </View>

        {/* Recent Listings */}
        <Text style={styles.sectionTitle}>My Recent Listings</Text>
        {myListings.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>You haven't listed any items yet.</Text>
            <Text style={styles.emptyHint}>Go to the Sell tab to get started.</Text>
          </View>
        ) : (
          myListings.slice(0, 3).map(item => (
            <View key={item.id} style={styles.listingRow}>
              <View style={styles.listingInfo}>
                <Text style={styles.listingTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.listingCategory}>{item.category}</Text>
              </View>
              <Text style={styles.listingPrice}>Nrs. {Math.round(item.price)}</Text>
            </View>
          ))
        )}

        {/* Cart Summary */}
        {cart.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Cart Summary</Text>
            {cart.map(item => (
              <View key={item.product.id} style={styles.listingRow}>
                <View style={styles.listingInfo}>
                  <Text style={styles.listingTitle} numberOfLines={1}>{item.product.title}</Text>
                  <Text style={styles.listingCategory}>Qty: {item.quantity}</Text>
                </View>
                <Text style={styles.listingPrice}>Nrs. {Math.round(item.product.price * item.quantity)}</Text>
              </View>
            ))}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>Nrs. {Math.round(cartTotal)}</Text>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  scroll: { padding: Spacing.md, paddingBottom: Spacing.xl },
  header: { marginBottom: Spacing.lg },
  greeting: { color: Colors.text.secondary, fontSize: FontSizes.body },
  username: { color: Colors.accent.cyan, fontSize: FontSizes.title, fontWeight: FontWeights.bold },
  sectionTitle: {
    color: Colors.text.secondary, fontSize: FontSizes.caption,
    fontWeight: FontWeights.semibold, letterSpacing: 1,
    marginTop: Spacing.lg, marginBottom: Spacing.sm,
  },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  statCard: {
    flex: 1, minWidth: '45%',
    backgroundColor: Colors.bg.card, borderRadius: Radius.card,
    borderWidth: 1, borderColor: Colors.border.subtle,
    padding: Spacing.md,
  },
  statValue: { color: Colors.accent.cyan, fontSize: 28, fontWeight: FontWeights.bold },
  statLabel: { color: Colors.text.primary, fontSize: FontSizes.body, fontWeight: FontWeights.semibold, marginTop: Spacing.xs },
  statSub: { color: Colors.text.secondary, fontSize: FontSizes.caption, marginTop: 2 },
  emptyBox: {
    backgroundColor: Colors.bg.card, borderRadius: Radius.card,
    borderWidth: 1, borderColor: Colors.border.subtle,
    padding: Spacing.lg, alignItems: 'center',
  },
  emptyText: { color: Colors.text.primary, fontSize: FontSizes.body, fontWeight: FontWeights.semibold },
  emptyHint: { color: Colors.text.secondary, fontSize: FontSizes.caption, marginTop: Spacing.xs },
  listingRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.bg.card, borderRadius: Radius.card,
    borderWidth: 1, borderColor: Colors.border.subtle,
    padding: Spacing.md, marginBottom: Spacing.sm,
  },
  listingInfo: { flex: 1 },
  listingTitle: { color: Colors.text.primary, fontSize: FontSizes.body, fontWeight: FontWeights.semibold },
  listingCategory: { color: Colors.text.secondary, fontSize: FontSizes.caption, marginTop: 2 },
  listingPrice: { color: Colors.accent.cyan, fontSize: FontSizes.body, fontWeight: FontWeights.bold },
  totalRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: Colors.bg.elevated, borderRadius: Radius.card,
    padding: Spacing.md, marginTop: Spacing.xs,
  },
  totalLabel: { color: Colors.text.secondary, fontSize: FontSizes.body, fontWeight: FontWeights.semibold },
  totalValue: { color: Colors.accent.cyan, fontSize: FontSizes.body, fontWeight: FontWeights.bold },
});
