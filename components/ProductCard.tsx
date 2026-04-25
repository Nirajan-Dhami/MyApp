import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../constants/theme';
import { Product } from '../data/mockProducts';
import { useApp } from '../context/AppContext';
import { ProductImage } from './ProductImage';

type Props = { product: Product; onPress: () => void };

export function ProductCard({ product, onPress }: Props) {
  const { cart, addToCart } = useApp();
  const scale = useRef(new Animated.Value(1)).current;
  const inCart = cart.some(item => item.product.id === product.id);

  function handlePressIn() {
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true }).start();
  }
  function handlePressOut() {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  }

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
      <Pressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} style={styles.card}>
        <ProductImage category={product.category} height={140} />
        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
          <Text style={styles.price}>Nrs. {Math.round(product.price)}</Text>
          <Text style={styles.seller}>by {product.sellerName}</Text>
        </View>
        <TouchableOpacity
          style={[styles.cartBtn, inCart && styles.cartBtnDisabled]}
          onPress={() => !inCart && addToCart(product)}
          activeOpacity={inCart ? 1 : 0.7}
        >
          <Text style={[styles.cartBtnText, inCart && styles.cartBtnTextDisabled]}>
            {inCart ? 'In Cart' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, margin: Spacing.sm / 2 },
  card: { backgroundColor: Colors.bg.card, borderRadius: Radius.card, borderWidth: 1, borderColor: Colors.border.subtle, overflow: 'hidden' },
  image: { width: '100%', height: 140, backgroundColor: Colors.bg.elevated },
  body: { padding: Spacing.sm },
  title: { color: Colors.text.primary, fontSize: FontSizes.body, fontWeight: FontWeights.semibold, marginBottom: Spacing.xs, lineHeight: 20 },
  price: { color: Colors.accent.cyan, fontSize: FontSizes.body, fontWeight: FontWeights.bold, marginBottom: Spacing.xs },
  seller: { color: Colors.text.secondary, fontSize: FontSizes.caption },
  cartBtn: { margin: Spacing.sm, marginTop: 0, backgroundColor: Colors.accent.cyan, borderRadius: Radius.button, paddingVertical: Spacing.xs + 2, alignItems: 'center' },
  cartBtnDisabled: { backgroundColor: Colors.bg.elevated },
  cartBtnText: { color: '#000', fontSize: FontSizes.caption, fontWeight: FontWeights.bold },
  cartBtnTextDisabled: { color: Colors.text.secondary },
});
