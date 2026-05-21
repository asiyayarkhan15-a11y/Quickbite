// Dashboard Screen — gradient hero, stats, quick actions and account card.
import React from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { COLORS, SIZES, SHADOW } from '../theme/colors';

const QUICK_LINKS = [
  { label: 'Browse Food', sub: 'Explore the menu', icon: 'restaurant', tab: 'Browse', color: '#FF5A1F' },
  { label: 'My Orders', sub: 'Track & reorder', icon: 'receipt', tab: 'Orders', color: '#1FB7A3' },
  { label: 'Favorites', sub: 'Your saved dishes', icon: 'heart', tab: 'Favorites', color: '#E5484D' },
  { label: 'Restaurants', sub: 'Top rated nearby', icon: 'storefront', tab: 'Browse', color: '#FFC233' },
];

const CATEGORIES = [
  { name: 'Pizza', icon: 'pizza' },
  { name: 'Burger', icon: 'fast-food' },
  { name: 'Drinks', icon: 'cafe' },
  { name: 'Dessert', icon: 'ice-cream' },
];

export default function DashboardScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();

  const displayName = user?.displayName || 'Foodie';
  const email = user?.email || '';

  // Ask before signing the user out.
  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => logout() },
    ]);
  };

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />

      {/* Gradient hero header */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <View style={styles.headerBlob} />
        <View style={styles.headerRow}>
          <View style={styles.userRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {displayName.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View>
              <Text style={styles.greeting}>Good day 👋</Text>
              <Text style={styles.userName} numberOfLines={1}>
                {displayName}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={21} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.emailPill}>
          <Ionicons name="mail" size={13} color={COLORS.white} />
          <Text style={styles.emailText} numberOfLines={1}>
            {email}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        {/* Promo banner — overlaps the header */}
        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <View style={styles.bannerBadge}>
              <Text style={styles.bannerBadgeText}>LIMITED OFFER</Text>
            </View>
            <Text style={styles.bannerTitle}>Free Delivery 🚀</Text>
            <Text style={styles.bannerSub}>On your first order over $20</Text>
            <TouchableOpacity
              style={styles.bannerBtn}
              onPress={() => navigation.navigate('Browse')}
            >
              <Text style={styles.bannerBtnText}>Order Now</Text>
              <Ionicons name="arrow-forward" size={13} color={COLORS.white} />
            </TouchableOpacity>
          </View>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400',
            }}
            style={styles.bannerImg}
          />
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: COLORS.dangerTint }]}>
              <Ionicons name="heart" size={17} color={COLORS.danger} />
            </View>
            <Text style={styles.statValue}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: COLORS.accentTint }]}>
              <Ionicons name="star" size={17} color={COLORS.accent} />
            </View>
            <Text style={styles.statValue}>4.8</Text>
            <Text style={styles.statLabel}>Avg Rating</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: COLORS.secondaryTint }]}>
              <Ionicons name="time" size={17} color={COLORS.secondary} />
            </View>
            <Text style={styles.statValue}>25m</Text>
            <Text style={styles.statLabel}>Delivery</Text>
          </View>
        </View>

        {/* Categories strip */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.catRow}>
          {CATEGORIES.map((c) => (
            <TouchableOpacity
              key={c.name}
              style={styles.catItem}
              onPress={() => navigation.navigate('Browse')}
            >
              <View style={styles.catIcon}>
                <Ionicons name={c.icon} size={22} color={COLORS.primary} />
              </View>
              <Text style={styles.catLabel}>{c.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick links grid */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.grid}>
          {QUICK_LINKS.map((link) => (
            <TouchableOpacity
              key={link.label}
              style={styles.gridItem}
              activeOpacity={0.88}
              onPress={() => navigation.navigate(link.tab)}
            >
              <View style={[styles.gridIcon, { backgroundColor: link.color }]}>
                <Ionicons name={link.icon} size={22} color={COLORS.white} />
              </View>
              <Text style={styles.gridLabel}>{link.label}</Text>
              <Text style={styles.gridSub}>{link.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Account card */}
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.accountCard}>
          <View style={styles.accountAvatar}>
            <Text style={styles.accountAvatarText}>
              {displayName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.accountName}>{displayName}</Text>
            <Text style={styles.accountEmail} numberOfLines={1}>
              {email}
            </Text>
          </View>
          <TouchableOpacity style={styles.signOutBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={17} color={COLORS.danger} />
            <Text style={styles.signOutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: SIZES.padding + 2,
    paddingBottom: 52,
    borderBottomLeftRadius: SIZES.radiusLg,
    borderBottomRightRadius: SIZES.radiusLg,
    overflow: 'hidden',
  },
  headerBlob: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -60,
    right: -40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    fontWeight: '800',
  },
  greeting: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: SIZES.small,
  },
  userName: {
    color: COLORS.white,
    fontSize: SIZES.h2,
    fontWeight: '800',
    marginTop: 1,
  },
  logoutBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emailPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 14,
  },
  emailText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    marginLeft: 6,
  },
  body: {
    padding: SIZES.padding,
    paddingTop: 0,
    paddingBottom: 36,
  },
  banner: {
    flexDirection: 'row',
    backgroundColor: COLORS.ink,
    borderRadius: SIZES.radiusLg,
    padding: 18,
    marginTop: -34,
    overflow: 'hidden',
    ...SHADOW.card,
  },
  bannerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  bannerBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: 0.6,
  },
  bannerTitle: {
    fontSize: SIZES.h2,
    fontWeight: '800',
    color: COLORS.white,
    marginTop: 8,
  },
  bannerSub: {
    fontSize: SIZES.small,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 3,
  },
  bannerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    marginTop: 12,
  },
  bannerBtnText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: SIZES.small,
    marginRight: 5,
  },
  bannerImg: {
    width: 96,
    height: 96,
    borderRadius: 18,
    alignSelf: 'center',
    marginLeft: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 4,
    ...SHADOW.soft,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 7,
  },
  statLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textLight,
    marginTop: 1,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 24,
    marginBottom: 12,
  },
  catRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  catItem: {
    alignItems: 'center',
    flex: 1,
  },
  catIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: COLORS.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },
  catLabel: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.text,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: 16,
    marginBottom: 12,
    ...SHADOW.soft,
  },
  gridIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11,
  },
  gridLabel: {
    fontSize: SIZES.body,
    fontWeight: '800',
    color: COLORS.ink,
  },
  gridSub: {
    fontSize: SIZES.tiny,
    color: COLORS.textLight,
    marginTop: 2,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: 14,
    ...SHADOW.soft,
  },
  accountAvatar: {
    width: 50,
    height: 50,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  accountAvatarText: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    fontWeight: '800',
  },
  accountName: {
    fontSize: SIZES.body,
    fontWeight: '800',
    color: COLORS.ink,
  },
  accountEmail: {
    fontSize: SIZES.small,
    color: COLORS.textLight,
    marginTop: 2,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.dangerTint,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
  },
  signOutText: {
    color: COLORS.danger,
    fontWeight: '800',
    fontSize: SIZES.small,
    marginLeft: 4,
  },
});
