import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, Category } from '../../data/mockProducts';
import { Toast } from '../../components/Toast';

export default function SellScreen() {
  const { addListing } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<Category | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toastVisible, setToastVisible] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = 'Title is required';
    if (!description.trim()) e.description = 'Description is required';
    if (!price.trim() || isNaN(Number(price)) || Number(price) <= 0) e.price = 'Enter a valid price';
    if (!category) e.category = 'Select a category';
    if (!imageUrl.trim()) e.imageUrl = 'Image URL is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    addListing({ title: title.trim(), description: description.trim(), price: parseFloat(price), category: category!, imageUrl: imageUrl.trim() });
    setTitle(''); setDescription(''); setPrice(''); setCategory(null); setImageUrl(''); setErrors({});
    setToastVisible(false);
    setTimeout(() => setToastVisible(true), 50);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.heading}>List an Item</Text>

          <Text style={styles.label}>Title</Text>
          <TextInput style={[styles.input, errors.title && styles.inputError]} placeholder="What are you selling?" placeholderTextColor={Colors.text.secondary} value={title} onChangeText={setTitle} />
          {errors.title && <Text style={styles.error}>{errors.title}</Text>}

          <Text style={styles.label}>Description</Text>
          <TextInput style={[styles.input, styles.multiline, errors.description && styles.inputError]} placeholder="Describe the item" placeholderTextColor={Colors.text.secondary} value={description} onChangeText={setDescription} multiline numberOfLines={4} textAlignVertical="top" />
          {errors.description && <Text style={styles.error}>{errors.description}</Text>}

          <Text style={styles.label}>Price ($)</Text>
          <TextInput style={[styles.input, errors.price && styles.inputError]} placeholder="0.00" placeholderTextColor={Colors.text.secondary} value={price} onChangeText={setPrice} keyboardType="decimal-pad" />
          {errors.price && <Text style={styles.error}>{errors.price}</Text>}

          <Text style={styles.label}>Category</Text>
          <View style={styles.chips}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity key={cat} style={[styles.chip, category === cat && styles.chipSelected]} onPress={() => setCategory(cat)}>
                <Text style={[styles.chipText, category === cat && styles.chipTextSelected]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {errors.category && <Text style={styles.error}>{errors.category}</Text>}

          <Text style={styles.label}>Image URL</Text>
          <TextInput style={[styles.input, errors.imageUrl && styles.inputError]} placeholder="https://..." placeholderTextColor={Colors.text.secondary} value={imageUrl} onChangeText={setImageUrl} keyboardType="url" autoCapitalize="none" />
          {errors.imageUrl && <Text style={styles.error}>{errors.imageUrl}</Text>}

          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.8}>
            <Text style={styles.submitBtnText}>List Item</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
      <Toast message="Item listed!" visible={toastVisible} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  scroll: { padding: Spacing.md, paddingBottom: Spacing.xl },
  heading: { color: Colors.accent.cyan, fontSize: FontSizes.title, fontWeight: FontWeights.bold, marginBottom: Spacing.lg },
  label: { color: Colors.text.secondary, fontSize: FontSizes.caption, fontWeight: FontWeights.semibold, letterSpacing: 0.8, marginBottom: Spacing.xs, marginTop: Spacing.md },
  input: { backgroundColor: Colors.bg.card, color: Colors.text.primary, borderRadius: Radius.button, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm + 2, fontSize: FontSizes.body, borderWidth: 1, borderColor: Colors.border.subtle },
  inputError: { borderColor: Colors.danger },
  multiline: { height: 100, paddingTop: Spacing.sm },
  error: { color: Colors.danger, fontSize: FontSizes.caption, marginTop: Spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs, marginTop: Spacing.xs },
  chip: { borderRadius: Radius.chip, borderWidth: 1, borderColor: Colors.border.subtle, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs, backgroundColor: Colors.bg.card },
  chipSelected: { backgroundColor: Colors.accent.cyan, borderColor: Colors.accent.cyan },
  chipText: { color: Colors.text.secondary, fontSize: FontSizes.caption, fontWeight: FontWeights.semibold },
  chipTextSelected: { color: '#000' },
  submitBtn: { marginTop: Spacing.xl, backgroundColor: Colors.accent.cyan, borderRadius: Radius.button, paddingVertical: Spacing.md, alignItems: 'center' },
  submitBtnText: { color: '#000', fontSize: FontSizes.body, fontWeight: FontWeights.bold },
});
