import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Smile, Music, FlaskConical, Camera } from 'lucide-react-native';
import { COLORS, FONTS, SHADOWS, SPACING } from '../constants/theme';

const ICON_MAP = {
  Smile: Smile,
  Music: Music,
  FlaskConical: FlaskConical,
  Camera: Camera,
};

export default function PersonaCard({ persona, onPress, style }) {
  const IconComponent = ICON_MAP[persona.icon] || Smile;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: persona.color }, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        <IconComponent color={persona.textColor} size={48} strokeWidth={2.5} />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.name, { color: persona.textColor }]}>
          {persona.name}
        </Text>
        <Text style={[styles.description, { color: persona.textColor }]}>
          {persona.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: SPACING.l,
    margin: SPACING.s,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 180,
    ...SHADOWS.soft,
    flex: 1,
  },
  iconContainer: {
    marginBottom: SPACING.m,
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: SPACING.m,
    borderRadius: 50,
  },
  textContainer: {
    alignItems: 'center',
  },
  name: {
    fontSize: FONTS.sizes.subtitle,
    fontWeight: FONTS.weights.bold,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  description: {
    fontSize: FONTS.sizes.small,
    fontWeight: FONTS.weights.medium,
    opacity: 0.9,
    textAlign: 'center',
  },
});
