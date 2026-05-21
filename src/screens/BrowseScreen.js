// Browse Screen (Q4) — API 1 (TheMealDB) food list + API 2 (restaurants).
// Includes search, loading indicators, error handling and tab toggle.
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import FoodCard from '../components/FoodCard';
import EmptyState from '../components/EmptyState';
import { fetchFoods, fetchRestaurants } from '../services/foodApi';
import { useFavorites } from '../context/FavoritesContext';
import { COLORS, SIZES, SHADOW } from '../theme/colors';

export default function BrowseScreen({ navigation }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const [tab, setTab] = useState('food'); // 'food' | 'restaurants'
  const [search, setSearch] = useState('');

  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // API 1: load food items, optionally filtered by a search term.
  const loadFoods = useCallback(async (query = '') => {
    setError(null);
    try {
      const data = await fetchFoods(query);
      setFoods(data);
    } catch (e) {
      setError('Could not load food items. Check your connection.');
      setFoods([]);
    }
  }, []);

  // API 2: load nearby restaurants.
  const loadRestaurants = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchRestaurants(10);
      setRestaurants(data);
    } catch (e) {
      setError('Could not load restaurants. Check your connection.');
      setRestaurants([]);
    }
  }, []);

  // Initial load for whichever tab is active.
  useEffect(() => {
    (async () => {
      setLoading(true);
      if (tab === 'food') {
        await loadFoods();
      } else {
        await loadRestaurants();
      }
      setLoading(false);
    })();
  }, [tab, loadFoods, loadRestaurants]);

  // Debounced-ish search: reload food list when the query changes.
  useEffect(() => {
    if (tab !== 'food') return;
    const handle = setTimeout(async () => {
      setLoading(true);
      await loadFoods(search.trim());
      setLoading(false);
    }, 450);
    return () => clearTimeout(handle);
  }, [search, tab, loadFoods]);

  // Pull-to-refresh handler.
  const onRefresh = async () => {
    setRefreshing(true);
    if (tab === 'food') {
      await loadFoods(search.trim());
    } else {
      await loadRestaurants();
    }
    setRefreshing(false);
  };

  const renderFood = ({ item }) => (
    <View style={styles.cardWrap}>
      <FoodCard
        food={item}
        onPress={() => navigation.navigate('FoodDetails', { food: item })}
        isFavorite={isFavorite(item.id)}
        onFavoritePress={() => toggleFavorite(item)}
      />
    </View>
  );

  const renderRestaurant = ({ item }) => (
    <View style={styles.restaurantCard}>
      <Image source={{ uri: item.image }} style={styles.restaurantImg} />
      <View style={{ flex: 1 }}>
        <Text style={styles.restaurantName} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={styles.restaurantRow}>
          <Ionicons name="location-outline" size={13} color={COLORS.textLight} />
          <Text style={styles.restaurantText} numberOfLines={1}>
            {item.address}
          </Text>
        </View>
        <View style={styles.restaurantRow}>
          <Ionicons name="time-outline" size={13} color={COLORS.textLight} />
          <Text style={styles.restaurantText}>{item.hours}</Text>
        </View>
      </View>
      <View style={styles.ratingBadge}>
        <Ionicons name="star" size={12} color={COLORS.white} />
        <Text style={styles.ratingBadgeText}>{item.rating}</Text>
      </View>
    </View>
  );

  const isFoodTab = tab === 'food';

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />
      <Header
        title="Browse"
        subtitle="Discover food & restaurants"
        rightIcon="cart-outline"
        onRightPress={() => navigation.navigate('Tabs', { screen: 'Orders' })}
      />

      <View style={styles.controls}>
        {/* Tab toggle */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tabBtn, isFoodTab && styles.tabBtnActive]}
            onPress={() => setTab('food')}
          >
            <Ionicons
              name="fast-food"
              size={16}
              color={isFoodTab ? COLORS.white : COLORS.textLight}
            />
            <Text style={[styles.tabText, isFoodTab && styles.tabTextActive]}>
              Food (API 1)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabBtn, !isFoodTab && styles.tabBtnActive]}
            onPress={() => setTab('restaurants')}
          >
            <Ionicons
              name="storefront"
              size={16}
              color={!isFoodTab ? COLORS.white : COLORS.textLight}
            />
            <Text style={[styles.tabText, !isFoodTab && styles.tabTextActive]}>
              Restaurants (API 2)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search only applies to the food list */}
        {isFoodTab && (
          <View style={{ marginTop: 12 }}>
            <SearchBar
              value={search}
              onChangeText={setSearch}
              onClear={() => setSearch('')}
              placeholder="Search for food..."
            />
          </View>
        )}
      </View>

      {/* Loading indicator */}
      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}

      {/* Error state */}
      {!loading && error && (
        <View style={styles.errorBox}>
          <Ionicons name="cloud-offline-outline" size={48} color={COLORS.danger} />
          <Text style={styles.errorTitle}>Something went wrong</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={onRefresh}>
            <Ionicons name="refresh" size={16} color={COLORS.white} />
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Food list */}
      {!loading && !error && isFoodTab && (
        <FlatList
          data={foods}
          keyExtractor={(item) => item.id}
          renderItem={renderFood}
          numColumns={2}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="No food found"
              message={`No results for "${search}". Try another search.`}
            />
          }
        />
      )}

      {/* Restaurant list */}
      {!loading && !error && !isFoodTab && (
        <FlatList
          data={restaurants}
          keyExtractor={(item) => item.id}
          renderItem={renderRestaurant}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <EmptyState
              icon="storefront-outline"
              title="No restaurants found"
              message="Pull down to refresh and try again."
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  controls: {
    padding: SIZES.padding,
    paddingBottom: 6,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: 4,
    ...SHADOW.soft,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: SIZES.radius - 4,
  },
  tabBtnActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.textLight,
    marginLeft: 6,
  },
  tabTextActive: {
    color: COLORS.white,
  },
  list: {
    paddingHorizontal: SIZES.padding - 6,
    paddingBottom: 96,
    flexGrow: 1,
  },
  cardWrap: {
    width: '50%',
  },
  loadingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: COLORS.textLight,
    fontSize: SIZES.body,
  },
  errorBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  errorTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 14,
  },
  errorText: {
    fontSize: SIZES.body,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: 6,
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: SIZES.radius,
    marginTop: 18,
  },
  retryText: {
    color: COLORS.white,
    fontWeight: '700',
    marginLeft: 6,
  },
  restaurantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: 12,
    marginHorizontal: 6,
    marginBottom: 12,
    ...SHADOW.soft,
  },
  restaurantImg: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: COLORS.border,
    marginRight: 12,
  },
  restaurantName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  restaurantText: {
    fontSize: SIZES.tiny,
    color: COLORS.textLight,
    marginLeft: 4,
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ratingBadgeText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: SIZES.tiny,
    marginLeft: 3,
  },
});
