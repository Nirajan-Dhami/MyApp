import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProductImage } from './ProductImage';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../constants/theme';
import { CartItem } from '../data/mockProducts';
import { useApp } from '../context/AppContext';

export function CartItemRow({ item }: { item: CartItem }) {
  const { updateCartQty, removeFromCart } = useApp();
  const { product, quantity } = item;

  return (
    <View style={styles.row}>
      <ProductImage category={product.category} height={90} width={90} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.price}>Nrs. {Math.round(product.price * quantity)}</Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => updateCartQty(product.id, quantity - 1)}>
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{quantity}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => updateCartQty(product.id, quantity + 1)}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.removeBtn} onPress={() => removeFromCart(product.id)}>
            <Text style={styles.removeBtnText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', backgroundColor: Colors.bg.card, borderRadius: Radius.card, borderWidth: 1, borderColor: Colors.border.subtle, marginBottom: Spacing.sm, overflow: 'hidden' },
  image: { width: 90, height: 90, backgroundColor: Colors.bg.elevated },
  info: { flex: 1, padding: Spacing.sm, justifyContent: 'space-between' },
  title: { color: Colors.text.primary, fontSize: FontSizes.caption, fontWeight: FontWeights.semibold, lineHeight: 18 },
  price: { color: Colors.accent.cyan, fontSize: FontSizes.body, fontWeight: FontWeights.bold },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  qtyBtn: { backgroundColor: Colors.bg.elevated, borderRadius: Radius.button, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { color: Colors.accent.cyan, fontSize: FontSizes.heading, fontWeight: FontWeights.bold, lineHeight: 22 },
  qty: { color: Colors.text.primary, fontSize: FontSizes.body, fontWeight: FontWeights.semibold, minWidth: 20, textAlign: 'center' },
  removeBtn: { marginLeft: 'auto', paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs, backgroundColor: Colors.danger, borderRadius: Radius.button },
  removeBtnText: { color: Colors.text.primary, fontSize: FontSizes.caption, fontWeight: FontWeights.semibold },
});
