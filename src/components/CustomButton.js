// Reusable button with a gradient primary fill plus outline / danger variants.
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOW } from '../theme/colors';

export default function CustomButton({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  style,
}) {
  const isOutline = variant === 'outline';
  const isDanger = variant === 'danger';
  const isSolid = !isOutline; // primary or danger use a filled look

  const labelColor = isOutline ? COLORS.primary : COLORS.white;

  const Inner = (
    <>
      {loading ? (
        <ActivityIndicator color={labelColor} />
      ) : (
        <>
          {icon && (
            <Ionicons
              name={icon}
              size={19}
              color={labelColor}
              style={styles.icon}
            />
          )}
          <Text style={[styles.label, { color: labelColor }]}>{title}</Text>
        </>
      )}
    </>
  );

  // Outline / danger render flat; primary renders a gradient.
  if (isOutline) {
    return (
      <TouchableOpacity
        style={[styles.base, styles.outline, (disabled || loading) && styles.disabled, style]}
        onPress={onPress}
        activeOpacity={0.85}
        disabled={disabled || loading}
      >
        {Inner}
      </TouchableOpacity>
    );
  }

  if (isDanger) {
    return (
      <TouchableOpacity
        style={[styles.base, styles.danger, (disabled || loading) && styles.disabled, style]}
        onPress={onPress}
        activeOpacity={0.85}
        disabled={disabled || loading}
      >
        {Inner}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      disabled={disabled || loading}
      style={[(disabled || loading) && styles.disabled, SHADOW.glow, style]}
    >
      <LinearGradient
        colors={[COLORS.accent, COLORS.primary, COLORS.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.base, styles.gradient]}
      >
        {/* subtle top highlight for depth */}
        <View style={styles.sheen} />
        {Inner}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradient: {
    overflow: 'hidden',
  },
  sheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  danger: {
    backgroundColor: COLORS.danger,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  icon: {
    marginRight: 9,
  },
});
