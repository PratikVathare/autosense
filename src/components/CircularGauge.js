import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Colors } from '../theme/colors';

export default function CircularGauge({
  size = 220,
  strokeWidth = 10,
  progress = 0.96, // 0 to 1
  color = Colors.primary,
  trailColor = Colors.surfaceContainerHighest,
  glow = true,
  isArc = false, // If true, renders a 270-degree speedo arc instead of a full circle
  valueText = '',
  subText = '',
  valueStyle,
  subTextStyle,
}) {
  const radius = (size - strokeWidth * 2) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  
  let strokeDasharray;
  let strokeDashoffset;
  let rotation = -90; // Default rotate start at top

  if (isArc) {
    // 270-degree arc (3/4 of a circle)
    const arcLength = circumference * 0.75;
    strokeDasharray = `${arcLength} ${circumference}`;
    strokeDashoffset = arcLength * (1 - progress);
    rotation = 135; // Start at bottom-left
  } else {
    // Full circle
    strokeDasharray = circumference;
    strokeDashoffset = circumference * (1 - progress);
  }

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg
        width={size}
        height={size}
        style={{ transform: [{ rotate: `${rotation}deg` }] }}
      >
        <Defs>
          <LinearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={color} />
            <Stop offset="100%" stopColor={isArc ? Colors.primaryContainer : Colors.secondary} />
          </LinearGradient>
        </Defs>

        {/* Track/Trail Circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="transparent"
          stroke={trailColor}
          strokeWidth={strokeWidth - 2}
          strokeDasharray={isArc ? `${circumference * 0.75} ${circumference}` : undefined}
          strokeLinecap="round"
        />

        {/* Progress Circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="transparent"
          stroke="url(#gaugeGrad)"
          strokeWidth={strokeWidth}
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </Svg>

      {/* Centered text overlay */}
      <View style={styles.textOverlay}>
        {valueText !== '' && (
          <Text style={[styles.valueText, valueStyle]}>{valueText}</Text>
        )}
        {subText !== '' && (
          <Text style={[styles.subText, subTextStyle]}>{subText}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  textOverlay: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  valueText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#E1E2EC',
  },
  subText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.secondary,
    marginTop: -2,
  },
});
