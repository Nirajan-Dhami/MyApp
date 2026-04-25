import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { CartItemRow } from '../../components/CartItemRow';
import { Toast } from '../../components/Toast';

export default function CartScreen() {
  const { cart } = useApp();
  const [toastVisible, setToastVisible] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  function handleCheckout() {
    setToastVisible(false);
    setTimeout(() => setToastVisible(true), 50);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.heading}>Cart</Text>
        {cart.length > 0 && <Text style={styles.count}>{cart.length} item{cart.length !== 1 ? 's' : ''}</Text>}
      </View>
      <FlatList
        data={cart}
        keyExtractor={item => item.product.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <CartItemRow item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🛒</Text>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptySubtitle}>Browse items on the Home tab and add them here.</Text>
          </View>
        }
      />
      {cart.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>Nrs. {Math.round(total)}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout} activeOpacity={0.8}>
            <Text style={styles.checkoutBtnText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
      <Toast message="Order placed! 🎉" visible={toastVisible} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  header: { paddingHorizontal: Spacing.md, paddingTop: Spacing.md, paddingBottom: Spacing.sm, flexDirection: 'row', alignItems: 'baseline', gap: Spacing.sm },
  heading: { color: Colors.accent.cyan, fontSize: FontSizes.title, fontWeight: FontWeights.bold },
  count: { color: Colors.text.secondary, fontSize: FontSizes.body },
  list: { padding: Spacing.md, paddingBottom: Spacing.xl },
  empty: { alignItems: 'center', paddingTop: Spacing.xl * 2, gap: Spacing.sm },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { color: Colors.text.primary, fontSize: FontSizes.heading, fontWeight: FontWeights.semibold },
  emptySubtitle: { color: Colors.text.secondary, fontSize: FontSizes.body, textAlign: 'center', paddingHorizontal: Spacing.xl },
  footer: { padding: Spacing.md, backgroundColor: Colors.bg.elevated, borderTopWidth: 1, borderTopColor: Colors.border.subtle },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.md },
  totalLabel: { color: Colors.text.secondary, fontSize: FontSizes.heading, fontWeight: FontWeights.semibold },
  totalValue: { color: Colors.accent.cyan, fontSize: FontSizes.heading, fontWeight: FontWeights.bold },
  checkoutBtn: { backgroundColor: Colors.accent.cyan, borderRadius: Radius.button, paddingVertical: Spacing.md, alignItems: 'center' },
  checkoutBtnText: { color: '#000', fontSize: FontSizes.body, fontWeight: FontWeights.bold },
});
