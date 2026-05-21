// Reusable food card with image overlay, rating chip and favorite toggle.
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOW } from '../theme/colors';

export default function FoodCard({
  food,
  onPress,
  onFavoritePress,
  isFavorite = false,
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.92}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: food.image }} style={styles.image} />
        {/* gradient scrim so the rating chip stays readable */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.35)']}
          style={styles.scrim}
        />

        {/* rating chip */}
        <View style={styles.ratingChip}>
          <Ionicons name="star" size={11} color={COLORS.accent} />
          <Text style={styles.ratingText}>{food.rating}</Text>
        </View>

        {onFavoritePress && (
          <TouchableOpacity
            style={styles.favBtn}
            onPress={onFavoritePress}
            hitSlop={8}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={18}
              color={isFavorite ? COLORS.danger : COLORS.textLight}
            />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.body}>
        <View style={styles.tag}>
          <Text style={styles.tagText} numberOfLines={1}>
            {food.category}
          </Text>
        </View>
        <Text style={styles.name} numberOfLines={1}>
          {food.name}
        </Text>

        <View style={styles.footer}>
          <View>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.price}>${food.price}</Text>
          </View>
          <View style={styles.addBtn}>
            <Ionicons name="arrow-forward" size={16} color={COLORS.white} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    margin: 7,
    overflow: 'hidden',
    ...SHADOW.card,
  },
  imageWrap: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 138,
    backgroundColor: COLORS.border,
  },
  scrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 50,
  },
  ratingChip: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(26,20,16,0.78)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9,
  },
  ratingText: {
    color: COLORS.white,
    fontSize: SIZES.tiny,
    fontWeight: '800',
    marginLeft: 3,
  },
  favBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.white,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.soft,
  },
  body: {
    padding: 12,
  },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryTint,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginBottom: 6,
  },
  tagText: {
    fontSize: SIZES.tiny,
    color: COLORS.primaryDark,
    fontWeight: '700',
  },
  name: {
    fontSize: SIZES.body,
    fontWeight: '800',
    color: COLORS.ink,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 10,
  },
  priceLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  price: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 1,
  },
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
