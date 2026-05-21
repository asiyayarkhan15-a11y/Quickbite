// Food Details Screen (Q4) — opens when a food card is tapped.
// Shows the full meal info and lets the user favorite it or order it.
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import Loader from '../components/Loader';
import { fetchFoodDetails } from '../services/foodApi';
import { useFavorites } from '../context/FavoritesContext';
import { COLORS, SIZES, SHADOW } from '../theme/colors';

export default function FoodDetailsScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { food: initialFood } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();

  const [food, setFood] = useState(initialFood);
  const [loading, setLoading] = useState(!initialFood.instructions);
  const [error, setError] = useState(null);

  // Fetch full details if the passed item didn't include instructions.
  useEffect(() => {
    if (initialFood.instructions) return;
    (async () => {
      try {
        const full = await fetchFoodDetails(initialFood.id);
        setFood(full);
      } catch (e) {
        setError('Could not load full details for this item.');
      } finally {
        setLoading(false);
      }
    })();
  }, [initialFood]);

  if (loading) {
    return <Loader message="Loading details..." />;
  }

  const favorite = isFavorite(food.id);

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>
        {/* Hero image with back + favorite buttons */}
        <View style={styles.hero}>
          <Image source={{ uri: food.image }} style={styles.heroImg} />
          <View style={styles.heroOverlay} />
          <View style={[styles.heroTop, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => toggleFavorite(food)}
            >
              <Ionicons
                name={favorite ? 'heart' : 'heart-outline'}
                size={22}
                color={favorite ? COLORS.danger : COLORS.text}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content card */}
        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{food.name}</Text>
            <Text style={styles.price}>${food.price}</Text>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaPill}>
              <Ionicons name="pricetag" size={13} color={COLORS.primary} />
              <Text style={styles.metaText}>{food.category}</Text>
            </View>
            {food.area ? (
              <View style={styles.metaPill}>
                <Ionicons name="globe-outline" size={13} color={COLORS.primary} />
                <Text style={styles.metaText}>{food.area}</Text>
              </View>
            ) : null}
            <View style={styles.metaPill}>
              <Ionicons name="star" size={13} color={COLORS.accent} />
              <Text style={styles.metaText}>{food.rating}</Text>
            </View>
          </View>

          {error ? (
            <View style={styles.errorBox}>
              <Ionicons name="warning-outline" size={18} color={COLORS.warning} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <Text style={styles.sectionTitle}>Preparation / Instructions</Text>
          <Text style={styles.instructions}>
            {food.instructions || 'No instructions available for this item.'}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom action bar */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 12 }]}>
        <CustomButton
          title={favorite ? 'Saved' : 'Favorite'}
          variant="outline"
          icon={favorite ? 'heart' : 'heart-outline'}
          style={styles.favBtn}
          onPress={() => toggleFavorite(food)}
        />
        <CustomButton
          title="Order Now"
          icon="bag-check-outline"
          style={styles.orderBtn}
          onPress={() =>
            // Orders is a tab inside the nested "Tabs" navigator, so we
            // target it via the parent screen name.
            navigation.navigate('Tabs', {
              screen: 'Orders',
              params: { prefill: { name: food.name, price: food.price } },
            })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  hero: {
    height: 300,
  },
  heroImg: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.border,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.12)',
  },
  heroTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.padding,
  },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.soft,
  },
  body: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: SIZES.radiusLg,
    borderTopRightRadius: SIZES.radiusLg,
    marginTop: -24,
    padding: SIZES.padding + 4,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    flex: 1,
    fontSize: SIZES.h1,
    fontWeight: '800',
    color: COLORS.text,
    marginRight: 12,
  },
  price: {
    fontSize: SIZES.h1,
    fontWeight: '800',
    color: COLORS.primary,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
    ...SHADOW.soft,
  },
  metaText: {
    fontSize: SIZES.small,
    color: COLORS.text,
    fontWeight: '600',
    marginLeft: 5,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF4E5',
    padding: 10,
    borderRadius: 12,
    marginTop: 8,
  },
  errorText: {
    color: COLORS.warning,
    fontSize: SIZES.small,
    marginLeft: 6,
    flex: 1,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 18,
    marginBottom: 8,
  },
  instructions: {
    fontSize: SIZES.body,
    color: COLORS.textLight,
    lineHeight: 23,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SIZES.padding,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  favBtn: {
    flex: 1,
    marginRight: 10,
  },
  orderBtn: {
    flex: 1.4,
  },
});
