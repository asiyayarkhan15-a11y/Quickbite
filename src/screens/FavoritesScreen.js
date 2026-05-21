// Favorites Screen (Q3) — view and manage AsyncStorage-backed favorites.
import React from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import FoodCard from '../components/FoodCard';
import EmptyState from '../components/EmptyState';
import CustomButton from '../components/CustomButton';
import { useFavorites } from '../context/FavoritesContext';
import { COLORS, SIZES } from '../theme/colors';

export default function FavoritesScreen({ navigation }) {
  const { favorites, removeFavorite, clearFavorites } = useFavorites();

  // Confirm before wiping all favorites.
  const handleClearAll = () => {
    if (favorites.length === 0) return;
    Alert.alert(
      'Clear All Favorites',
      'This will remove every saved favorite. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => {
            clearFavorites();
            Alert.alert('Done', 'All favorites have been cleared.');
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.cardWrap}>
      <FoodCard
        food={item}
        onPress={() => navigation.navigate('FoodDetails', { food: item })}
        isFavorite
        onFavoritePress={() => removeFavorite(item.id)}
      />
    </View>
  );

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />
      <Header
        title="Favorites"
        subtitle={`${favorites.length} saved item${
          favorites.length === 1 ? '' : 's'
        }`}
      />

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          favorites.length > 0 ? (
            <View style={styles.toolbar}>
              <View style={styles.infoPill}>
                <Ionicons name="heart" size={14} color={COLORS.danger} />
                <Text style={styles.infoText}>Saved locally on this device</Text>
              </View>
              <CustomButton
                title="Clear All"
                variant="danger"
                icon="trash-outline"
                style={styles.clearBtn}
                onPress={handleClearAll}
              />
            </View>
          ) : null
        }
        ListEmptyComponent={
          <EmptyState
            icon="heart-dislike-outline"
            title="No favorites yet"
            message="Tap the heart on any food item to save it here. Favorites stay even after you restart the app."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  list: {
    padding: SIZES.padding - 6,
    paddingBottom: 96,
    flexGrow: 1,
  },
  cardWrap: {
    width: '50%',
  },
  toolbar: {
    paddingHorizontal: 6,
    marginBottom: 10,
  },
  infoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 10,
  },
  infoText: {
    fontSize: SIZES.tiny,
    color: COLORS.textLight,
    marginLeft: 6,
  },
  clearBtn: {
    paddingVertical: 11,
  },
});
