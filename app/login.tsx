import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView, Platform, SafeAreaView, ScrollView,
  StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

function firebaseError(code: string): string {
  switch (code) {
    case 'auth/email-already-in-use': return 'This email is already registered.';
    case 'auth/invalid-email': return 'Enter a valid email address.';
    case 'auth/weak-password': return 'Password must be at least 6 characters.';
    case 'auth/user-not-found': return 'No account found with this email.';
    case 'auth/wrong-password': return 'Incorrect password.';
    case 'auth/invalid-credential': return 'Invalid email or password.';
    case 'auth/too-many-requests': return 'Too many attempts. Try again later.';
    default: return 'Something went wrong. Please try again.';
  }
}

export default function LoginScreen() {
  const { signIn, signUp } = useAuth();
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!isLogin && !name.trim()) e.name = 'Username is required';
    if (!email.trim() || !email.includes('@')) e.email = 'Enter a valid email';
    if (!password || password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    setSubmitting(true);
    setErrors({});
    try {
      if (isLogin) {
        await signIn(email.trim(), password);
      } else {
        await signUp(email.trim(), password, name.trim());
      }
      router.replace('/(tabs)');
    } catch (err: any) {
      const code = err?.code ?? '';
      setErrors({ submit: firebaseError(code) });
    } finally {
      setSubmitting(false);
    }
  }

  function toggleMode() {
    setIsLogin(prev => !prev);
    setErrors({});
    setName('');
    setEmail('');
    setPassword('');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          <View style={styles.logoArea}>
            <Text style={styles.logo}>MarketX</Text>
            <Text style={styles.tagline}>Buy & Sell, your way.</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>{isLogin ? 'Welcome back' : 'Create account'}</Text>

            {!isLogin && (
              <>
                <Text style={styles.label}>Username</Text>
                <TextInput
                  style={[styles.input, errors.name && styles.inputError]}
                  placeholder="Your name"
                  placeholderTextColor={Colors.text.secondary}
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="none"
                />
                {errors.name && <Text style={styles.error}>{errors.name}</Text>}
              </>
            )}

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="you@email.com"
              placeholderTextColor={Colors.text.secondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email && <Text style={styles.error}>{errors.email}</Text>}

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={[styles.input, errors.password && styles.inputError]}
              placeholder="••••••••"
              placeholderTextColor={Colors.text.secondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            {errors.password && <Text style={styles.error}>{errors.password}</Text>}

            {errors.submit && (
              <View style={styles.submitError}>
                <Text style={styles.error}>{errors.submit}</Text>
              </View>
            )}

            <TouchableOpacity
              style={[styles.submitBtn, submitting && { opacity: 0.6 }]}
              onPress={handleSubmit}
              activeOpacity={0.8}
              disabled={submitting}
            >
              {submitting
                ? <ActivityIndicator color="#000" />
                : <Text style={styles.submitBtnText}>{isLogin ? 'Sign In' : 'Sign Up'}</Text>
              }
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={toggleMode} style={styles.toggleRow}>
            <Text style={styles.toggleText}>
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <Text style={styles.toggleLink}>{isLogin ? 'Sign Up' : 'Sign In'}</Text>
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  scroll: { flexGrow: 1, padding: Spacing.md, justifyContent: 'center' },
  logoArea: { alignItems: 'center', marginBottom: Spacing.xl },
  logo: { color: Colors.accent.cyan, fontSize: 36, fontWeight: FontWeights.bold, letterSpacing: 2 },
  tagline: { color: Colors.text.secondary, fontSize: FontSizes.body, marginTop: Spacing.xs },
  card: {
    backgroundColor: Colors.bg.card, borderRadius: Radius.card,
    borderWidth: 1, borderColor: Colors.border.subtle,
    padding: Spacing.lg, marginBottom: Spacing.md,
  },
  title: { color: Colors.text.primary, fontSize: FontSizes.heading, fontWeight: FontWeights.bold, marginBottom: Spacing.lg },
  label: { color: Colors.text.secondary, fontSize: FontSizes.caption, fontWeight: FontWeights.semibold, letterSpacing: 0.8, marginBottom: Spacing.xs, marginTop: Spacing.md },
  input: {
    backgroundColor: Colors.bg.elevated, color: Colors.text.primary,
    borderRadius: Radius.button, paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2, fontSize: FontSizes.body,
    borderWidth: 1, borderColor: Colors.border.subtle,
  },
  inputError: { borderColor: Colors.danger },
  error: { color: Colors.danger, fontSize: FontSizes.caption, marginTop: Spacing.xs },
  submitError: { marginTop: Spacing.md },
  submitBtn: {
    marginTop: Spacing.lg, backgroundColor: Colors.accent.cyan,
    borderRadius: Radius.button, paddingVertical: Spacing.md, alignItems: 'center',
  },
  submitBtnText: { color: '#000', fontSize: FontSizes.body, fontWeight: FontWeights.bold },
  toggleRow: { alignItems: 'center', paddingVertical: Spacing.md },
  toggleText: { color: Colors.text.secondary, fontSize: FontSizes.body },
  toggleLink: { color: Colors.accent.cyan, fontWeight: FontWeights.semibold },
});
