import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProductImage } from '../../components/ProductImage';
import { useLocalSearchParams } from 'expo-router';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { listings, cart, addToCart } = useApp();

  const product = listings.find(p => p.id === id);
  const inCart = cart.some(item => item.product.id === id);

  if (!product) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}><Text style={styles.notFound}>Product not found.</Text></View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ProductImage category={product.category} height={280} />
        <View style={styles.content}>
          <View style={styles.badge}><Text style={styles.badgeText}>{product.category}</Text></View>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>Nrs. {Math.round(product.price)}</Text>
          <Text style={styles.seller}>Sold by <Text style={styles.sellerName}>{product.sellerName}</Text></Text>
          <View style={styles.divider} />
          <Text style={styles.descLabel}>Description</Text>
          <Text style={styles.desc}>{product.description}</Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.cartBtn, inCart && styles.cartBtnDisabled]}
          onPress={() => !inCart && addToCart(product)}
          activeOpacity={inCart ? 1 : 0.8}
        >
          <Text style={[styles.cartBtnText, inCart && styles.cartBtnTextDisabled]}>
            {inCart ? 'Already in Cart' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  scroll: { paddingBottom: Spacing.xl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFound: { color: Colors.text.secondary, fontSize: FontSizes.body },
  image: { width: '100%', height: 280, backgroundColor: Colors.bg.elevated },
  content: { padding: Spacing.md },
  badge: { alignSelf: 'flex-start', backgroundColor: Colors.accent.violet, borderRadius: Radius.chip, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs, marginBottom: Spacing.sm },
  badgeText: { color: Colors.text.primary, fontSize: FontSizes.caption, fontWeight: FontWeights.semibold },
  title: { color: Colors.text.primary, fontSize: FontSizes.heading, fontWeight: FontWeights.bold, marginBottom: Spacing.sm, lineHeight: 26 },
  price: { color: Colors.accent.cyan, fontSize: 28, fontWeight: FontWeights.bold, marginBottom: Spacing.xs },
  seller: { color: Colors.text.secondary, fontSize: FontSizes.body, marginBottom: Spacing.md },
  sellerName: { color: Colors.accent.neon, fontWeight: FontWeights.semibold },
  divider: { height: 1, backgroundColor: Colors.border.subtle, marginBottom: Spacing.md },
  descLabel: { color: Colors.text.secondary, fontSize: FontSizes.caption, fontWeight: FontWeights.semibold, letterSpacing: 1, marginBottom: Spacing.xs },
  desc: { color: Colors.text.primary, fontSize: FontSizes.body, lineHeight: 22 },
  footer: { padding: Spacing.md, backgroundColor: Colors.bg.primary, borderTopWidth: 1, borderTopColor: Colors.border.subtle },
  cartBtn: { backgroundColor: Colors.accent.cyan, borderRadius: Radius.button, paddingVertical: Spacing.md, alignItems: 'center' },
  cartBtnDisabled: { backgroundColor: Colors.bg.elevated },
  cartBtnText: { color: '#000', fontSize: FontSizes.body, fontWeight: FontWeights.bold },
  cartBtnTextDisabled: { color: Colors.text.secondary },
});
