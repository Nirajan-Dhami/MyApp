import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Category } from '../data/mockProducts';
import { Colors } from '../constants/theme';

const CATEGORY_ICONS: Record<Category, keyof typeof Ionicons.glyphMap> = {
  Electronics: 'hardware-chip-outline',
  Clothing:    'shirt-outline',
  Books:       'book-outline',
  Home:        'home-outline',
  Sports:      'football-outline',
};

type Props = {
  category: Category;
  height?: number;
  width?: number | string;
};

export function ProductImage({ category, height = 140, width = '100%' }: Props) {
  const icon = CATEGORY_ICONS[category] ?? 'cube-outline';

  return (
    <View style={[styles.container, { height, width: width as any }]}>
      <Ionicons name={icon} size={48} color={Colors.accent.cyan} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.subtle,
  },
});
