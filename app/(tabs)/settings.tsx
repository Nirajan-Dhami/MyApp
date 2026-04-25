import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSizes, FontWeights, Radius, Spacing } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function SettingsScreen() {
  const { user, signOut } = useAuth();
  const { myListings, cart } = useApp();
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    router.replace('/login');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.heading}>Settings</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase() ?? '?'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name ?? 'User'}</Text>
            <Text style={styles.profileEmail}>{user?.email ?? ''}</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{myListings.length}</Text>
            <Text style={styles.statLabel}>Listings</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{cart.length}</Text>
            <Text style={styles.statLabel}>In Cart</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <Ionicons name="person-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.menuText}>Edit Profile</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.text.secondary} style={styles.menuChevron} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <Ionicons name="notifications-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.menuText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.text.secondary} style={styles.menuChevron} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <Ionicons name="shield-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.menuText}>Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.text.secondary} style={styles.menuChevron} />
          </TouchableOpacity>
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color={Colors.danger} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  scroll: { flex: 1, padding: Spacing.md },
  header: { marginBottom: Spacing.lg },
  heading: { color: Colors.accent.cyan, fontSize: FontSizes.title, fontWeight: FontWeights.bold },
  profileCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.bg.card, borderRadius: Radius.card,
    borderWidth: 1, borderColor: Colors.border.subtle,
    padding: Spacing.md, marginBottom: Spacing.md,
  },
  avatar: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: Colors.accent.violet,
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
  },
  avatarText: { color: '#fff', fontSize: FontSizes.title, fontWeight: FontWeights.bold },
  profileInfo: { flex: 1 },
  profileName: { color: Colors.text.primary, fontSize: FontSizes.heading, fontWeight: FontWeights.bold },
  profileEmail: { color: Colors.text.secondary, fontSize: FontSizes.caption, marginTop: 2 },
  statsRow: {
    flexDirection: 'row', backgroundColor: Colors.bg.card,
    borderRadius: Radius.card, borderWidth: 1, borderColor: Colors.border.subtle,
    marginBottom: Spacing.md, padding: Spacing.md,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statValue: { color: Colors.accent.cyan, fontSize: FontSizes.title, fontWeight: FontWeights.bold },
  statLabel: { color: Colors.text.secondary, fontSize: FontSizes.caption, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: Colors.border.subtle },
  section: {
    backgroundColor: Colors.bg.card, borderRadius: Radius.card,
    borderWidth: 1, borderColor: Colors.border.subtle,
    marginBottom: Spacing.md, overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border.subtle,
  },
  menuText: { flex: 1, color: Colors.text.primary, fontSize: FontSizes.body, marginLeft: Spacing.sm },
  menuChevron: { marginLeft: 'auto' },
  signOutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: Colors.bg.card, borderRadius: Radius.card,
    borderWidth: 1, borderColor: Colors.danger,
    padding: Spacing.md, gap: Spacing.sm,
  },
  signOutText: { color: Colors.danger, fontSize: FontSizes.body, fontWeight: FontWeights.semibold },
});
