// Signup Screen — register a new user with Firebase Auth.
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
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
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import { validateSignup, firebaseAuthErrorMessage } from '../utils/validation';
import { COLORS, SIZES, SHADOW } from '../theme/colors';

export default function SignupScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { signup } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSignup = async () => {
    const validationErrors = validateSignup(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await signup(form.name, form.email, form.password);
      Alert.alert('Welcome!', 'Your account has been created successfully.');
      // Navigation switches automatically once auth state updates.
    } catch (e) {
      Alert.alert('Signup Failed', firebaseAuthErrorMessage(e.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />

      {/* Curved gradient banner */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.banner, { paddingTop: insets.top + 12 }]}
      >
        <View style={styles.bannerBlob} />
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <View style={styles.bannerIcon}>
          <Ionicons name="person-add" size={28} color={COLORS.primary} />
        </View>
        <Text style={styles.bannerTitle}>Create Account</Text>
        <Text style={styles.bannerSub}>
          Sign up to start ordering with QuickBite
        </Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 30 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formCard}>
          <CustomInput
            label="Full Name"
            icon="person-outline"
            placeholder="John Doe"
            value={form.name}
            onChangeText={(v) => update('name', v)}
            error={errors.name}
          />
          <CustomInput
            label="Email"
            icon="mail-outline"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={form.email}
            onChangeText={(v) => update('email', v)}
            error={errors.email}
          />
          <CustomInput
            label="Password"
            icon="lock-closed-outline"
            placeholder="Minimum 6 characters"
            secureTextEntry
            value={form.password}
            onChangeText={(v) => update('password', v)}
            error={errors.password}
          />
          <CustomInput
            label="Confirm Password"
            icon="lock-closed-outline"
            placeholder="Re-enter your password"
            secureTextEntry
            value={form.confirmPassword}
            onChangeText={(v) => update('confirmPassword', v)}
            error={errors.confirmPassword}
          />

          <CustomButton
            title="Sign Up"
            onPress={handleSignup}
            loading={loading}
            style={{ marginTop: 4 }}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.footerLink}>Log In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  banner: {
    paddingHorizontal: SIZES.padding + 6,
    paddingBottom: 46,
    borderBottomLeftRadius: SIZES.radiusXl,
    borderBottomRightRadius: SIZES.radiusXl,
    overflow: 'hidden',
  },
  bannerBlob: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -70,
    right: -40,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerIcon: {
    width: 62,
    height: 62,
    borderRadius: 21,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  bannerTitle: {
    fontSize: SIZES.h1,
    fontWeight: '800',
    color: COLORS.white,
    marginTop: 14,
  },
  bannerSub: {
    fontSize: SIZES.body,
    color: 'rgba(255,255,255,0.88)',
    marginTop: 4,
  },
  content: {
    paddingHorizontal: SIZES.padding + 6,
    flexGrow: 1,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding + 4,
    marginTop: -28,
    ...SHADOW.card,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: COLORS.textLight,
    fontSize: SIZES.body,
  },
  footerLink: {
    color: COLORS.primary,
    fontSize: SIZES.body,
    fontWeight: '800',
  },
});
