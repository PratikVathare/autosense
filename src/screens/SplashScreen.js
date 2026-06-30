import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Animated, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  // Animation drivers
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const loadingAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Run entrance text animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Run loading bar animation
    Animated.timing(loadingAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false, // width/layout animations cannot use native driver
    }).start();

    // Redirect to ConnectVehicle screen after loading finishes
    const timer = setTimeout(() => {
      navigation.replace('ConnectVehicle');
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const barWidth = loadingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 140], // Max width of loading bar
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Dark Ambient Radial background */}
      <LinearGradient
        colors={[Colors.background, '#070A10']}
        style={StyleSheet.absoluteFill}
      />
      
      {/* Decorative Blur Ambient Glows */}
      <View style={styles.glow} />

      {/* Main Content Area */}
      <View style={styles.content}>
        {/* Animated Logo Container */}
        <Animated.View style={[styles.logoContainer, { opacity: fadeAnim }]}>
          <LinearGradient
            colors={['rgba(61, 98, 175, 0.25)', 'rgba(11, 15, 25, 0.45)']}
            style={styles.logoBlur}
          >
            <View style={styles.logoBorder}>
              <MaterialCommunityIcons name="security" size={72} color={Colors.primaryDim} />
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Identity & Branding Section */}
        <View style={styles.textContainer}>
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <Text style={styles.brandTitle}>AutoSense</Text>
            <Text style={styles.brandSubtitle}>AI Vehicle Health Assistant</Text>
          </Animated.View>
        </View>

        {/* Loading Indicator */}
        <Animated.View style={[styles.loadingContainer, { opacity: fadeAnim }]}>
          <View style={styles.progressBarBg}>
            <Animated.View style={[styles.progressBarFill, { width: barWidth }]} />
          </View>
          <Text style={styles.loadingText}>Initializing Systems</Text>
        </Animated.View>
      </View>

      {/* Background Graphic Accent (Clean dashboard visual representation) */}
      <View style={styles.dashboardAccent} pointerEvents="none">
        <MaterialCommunityIcons name="car-outline" size={140} color="rgba(173, 198, 255, 0.05)" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: 'rgba(59, 130, 246, 0.07)',
    top: '25%',
    filter: 'blur(80px)', // works on web, ignored on older native builds
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    paddingHorizontal: 24,
  },
  logoContainer: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 8,
    marginBottom: 32,
  },
  logoBlur: {
    width: 120,
    height: 120,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  logoBorder: {
    width: 100,
    height: 100,
    borderRadius: 24,
    backgroundColor: 'rgba(29, 32, 39, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(173, 198, 255, 0.2)',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  brandTitle: {
    fontSize: 40,
    fontWeight: '800',
    color: Colors.primaryDim,
    letterSpacing: -1.5,
    textAlign: 'center',
  },
  brandSubtitle: {
    fontSize: 15,
    color: 'rgba(194, 198, 214, 0.8)',
    marginTop: 6,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
  },
  progressBarBg: {
    width: 140,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 99,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primaryDim,
    borderRadius: 99,
  },
  loadingText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  dashboardAccent: {
    position: 'absolute',
    bottom: 20,
    opacity: 0.8,
  },
});
