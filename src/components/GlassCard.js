import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors } from '../theme/colors';

export default function GlassCard({ children, style, contentStyle, intensity = 40, tint = 'dark' }) {
  return (
    <View style={[styles.cardContainer, style]}>
      {/* Backdrop blur layer */}
      <BlurView intensity={intensity} tint={tint} style={StyleSheet.absoluteFill} />
      
      {/* Subtle top/left light reflection glow overlay */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View style={styles.topReflect} />
      </View>

      <View style={[styles.content, contentStyle]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderGlass,
    backgroundColor: 'rgba(22, 27, 34, 0.65)',
  },
  topReflect: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    width: '100%',
  },
  content: {
    padding: 16,
  },
});
