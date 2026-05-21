// Welcome Screen — bold landing page with hero image, brand and CTAs.
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import { COLORS, SIZES } from '../theme/colors';

const HIGHLIGHTS = [
  { icon: 'flash', text: 'Fast delivery' },
  { icon: 'fast-food', text: '1000+ dishes' },
  { icon: 'shield-checkmark', text: 'Secure pay' },
];

export default function WelcomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const slide = useRef(new Animated.Value(40)).current;
  const fade = useRef(new Animated.Value(0)).current;

  // Staggered entrance for the content card.
  useEffect(() => {
    Animated.parallel([
      Animated.timing(slide, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(fade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slide, fade]);

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />

      {/* Hero image top half */}
      <View style={styles.hero}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900',
          }}
          style={styles.heroImg}
        />
        <LinearGradient
          colors={['transparent', 'rgba(26,20,16,0.4)', COLORS.background]}
          style={styles.heroFade}
        />
        <View style={[styles.logoRow, { top: insets.top + 20 }]}>
          <View style={styles.logoCircle}>
            <Ionicons name="fast-food" size={22} color={COLORS.white} />
          </View>
          <Text style={styles.logoText}>QuickBite</Text>
        </View>
      </View>

      {/* Content card */}
      <Animated.View
        style={[
          styles.content,
          {
            paddingBottom: insets.bottom + 24,
            opacity: fade,
            transform: [{ translateY: slide }],
          },
        ]}
      >
        <Text style={styles.kicker}>WELCOME TO QUICKBITE</Text>
        <Text style={styles.title}>
          Crave it.{'\n'}
          <Text style={styles.titleAccent}>Tap it.</Text> Get it.
        </Text>
        <Text style={styles.subtitle}>
          Your favourite meals from the best local kitchens — delivered hot
          and fast to your door.
        </Text>

        {/* highlight pills */}
        <View style={styles.highlights}>
          {HIGHLIGHTS.map((h) => (
            <View key={h.text} style={styles.pill}>
              <Ionicons name={h.icon} size={15} color={COLORS.primary} />
              <Text style={styles.pillText}>{h.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <CustomButton
            title="Get Started"
            icon="arrow-forward"
            onPress={() => navigation.navigate('Signup')}
          />
          <View style={{ height: 12 }} />
          <CustomButton
            title="I already have an account"
            variant="outline"
            onPress={() => navigation.navigate('Login')}
          />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  hero: {
    height: '52%',
  },
  heroImg: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.ink,
  },
  heroFade: {
    ...StyleSheet.absoluteFillObject,
  },
  logoRow: {
    position: 'absolute',
    left: SIZES.padding + 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },
  logoText: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  content: {
    flex: 1,
    paddingHorizontal: SIZES.padding + 6,
    justifyContent: 'flex-end',
  },
  kicker: {
    fontSize: SIZES.tiny,
    fontWeight: '800',
    letterSpacing: 2,
    color: COLORS.primary,
    marginBottom: 8,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.ink,
    lineHeight: 42,
  },
  titleAccent: {
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: SIZES.body,
    color: COLORS.textLight,
    marginTop: 12,
    lineHeight: 22,
  },
  highlights: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 18,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pillText: {
    fontSize: SIZES.small,
    color: COLORS.text,
    fontWeight: '600',
    marginLeft: 5,
  },
  actions: {
    marginTop: 18,
  },
});
