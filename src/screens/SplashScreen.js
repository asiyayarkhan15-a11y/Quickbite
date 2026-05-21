// Splash Screen (Q5) — branded loading screen shown while Firebase
// restores the auth session on startup.
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../theme/colors';

export default function SplashScreen() {
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  // Simple entrance animation for the logo.
  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scale, opacity]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Animated.View
        style={[styles.logoWrap, { transform: [{ scale }], opacity }]}
      >
        <View style={styles.logoCircle}>
          <Ionicons name="fast-food" size={56} color={COLORS.primary} />
        </View>
        <Text style={styles.brand}>QuickBite</Text>
        <Text style={styles.tagline}>Food Delivery</Text>
      </Animated.View>

      <Text style={styles.footer}>Preparing your kitchen...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  brand: {
    fontSize: 38,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: SIZES.body,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    letterSpacing: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 60,
    color: 'rgba(255,255,255,0.8)',
    fontSize: SIZES.small,
  },
});
