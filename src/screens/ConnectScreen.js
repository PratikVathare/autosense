import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Animated, Easing, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import GlassCard from '../components/GlassCard';

export default function ConnectScreen({ navigation }) {
  const [connectState, setConnectState] = useState('idle'); // idle, connecting, connected
  const [deviceStatus, setDeviceStatus] = useState('Ready to Pair');

  // Pulse animation values
  const pulse1 = useRef(new Animated.Value(0.8)).current;
  const pulse2 = useRef(new Animated.Value(0.8)).current;
  const opacity1 = useRef(new Animated.Value(0.3)).current;
  const opacity2 = useRef(new Animated.Value(0.3)).current;

  // Spin animation for connect spinner
  const spinValue = useRef(new Animated.Value(0)).current;

  // Start radar pulse animation loops
  useEffect(() => {
    const createPulse = (pulse, opacity, delay) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(pulse, {
              toValue: 1.6,
              duration: 2500,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 2500,
              useNativeDriver: true,
            }),
          ]),
        ])
      );
    };

    const pulseAnim1 = createPulse(pulse1, opacity1, 0);
    const pulseAnim2 = createPulse(pulse2, opacity2, 1000);

    pulseAnim1.start();
    pulseAnim2.start();

    return () => {
      pulseAnim1.stop();
      pulseAnim2.stop();
    };
  }, []);

  // Spin animation driver for connecting icon
  useEffect(() => {
    if (connectState === 'connecting') {
      Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 1500,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    } else {
      spinValue.setValue(0);
    }
  }, [connectState]);

  const handleConnect = () => {
    if (connectState !== 'idle') return;

    setConnectState('connecting');
    setDeviceStatus('Pairing with device...');

    // Simulate OBD2 pairing delay
    setTimeout(() => {
      setConnectState('connected');
      setDeviceStatus('Paired & Encrypted');

      // Auto redirect to main dashboard tab bar
      setTimeout(() => {
        navigation.replace('AppMain');
      }, 1000);
    }, 2000);
  };

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Background Glow */}
      <LinearGradient
        colors={[Colors.background, '#090D16']}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glowOverlay} />

      <main style={styles.main}>
        {/* Header Title */}
        <View style={styles.header}>
          <Text style={styles.title}>Connect Your Vehicle</Text>
          <Text style={styles.subtitle}>
            Enable Bluetooth to sync with your onboard diagnostics.
          </Text>
        </View>

        {/* Pulse Radar Animation */}
        <View style={styles.radarContainer}>
          <Animated.View
            style={[
              styles.pulseCircle,
              {
                transform: [{ scale: pulse1 }],
                opacity: opacity1,
              },
            ]}
          />
          <Animated.View
            style={[
              styles.pulseCircle,
              {
                transform: [{ scale: pulse2 }],
                opacity: opacity2,
              },
            ]}
          />
          <View style={styles.btIconCircle}>
            <Ionicons name="bluetooth" size={38} color={Colors.primary} />
          </View>
        </View>

        {/* OBD Vector Illustration */}
        <View style={styles.illustrationCard}>
          <LinearGradient
            colors={['rgba(29,32,39,0.3)', 'rgba(16,19,26,0.3)']}
            style={styles.illustrationBg}
          >
            <Ionicons name="car-sport" size={80} color="rgba(59, 130, 246, 0.45)" style={{ alignSelf: 'center' }} />
            <View style={styles.signalLines}>
              <MaterialCommunityIcons name="wifi" size={24} color={connectState === 'connected' ? Colors.secondary : Colors.primary} style={styles.wifiIcon} />
              <Text style={[styles.signalText, { color: connectState === 'connected' ? Colors.secondary : Colors.primary }]}>
                {connectState === 'connected' ? 'OBD LINK ACTIVE' : 'OBD SCANNER DETECTED'}
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* Devices List */}
        <View style={styles.devicesSection}>
          <Text style={styles.sectionLabel}>Searching for devices...</Text>
          
          {/* Active Device Card */}
          <TouchableOpacity
            style={styles.deviceButton}
            onPress={handleConnect}
            activeOpacity={0.8}
          >
            <GlassCard contentStyle={styles.deviceCardContent}>
              <View style={styles.deviceLeft}>
                <View style={[
                  styles.deviceIconBox,
                  { backgroundColor: connectState === 'connected' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(59, 130, 246, 0.1)' }
                ]}>
                  <MaterialCommunityIcons 
                    name="lan-connect" 
                    size={22} 
                    color={connectState === 'connected' ? Colors.secondary : Colors.primary} 
                  />
                </View>
                <View>
                  <Text style={styles.deviceName}>ESP32_OBD</Text>
                  <Text style={[
                    styles.deviceStatus, 
                    { color: connectState === 'connected' ? Colors.secondary : Colors.primaryDim }
                  ]}>
                    {deviceStatus}
                  </Text>
                </View>
              </View>
              <Ionicons 
                name="chevron-forward" 
                size={20} 
                color={Colors.primary} 
              />
            </GlassCard>
          </TouchableOpacity>

          {/* Skeleton placeholder */}
          <View style={styles.skeletonCard}>
            <View style={styles.skeletonIcon} />
            <View style={styles.skeletonTexts}>
              <View style={styles.skeletonTitle} />
              <View style={styles.skeletonSubtitle} />
            </View>
          </View>
        </View>

        {/* Action Button Section */}
        <View style={styles.actionSection}>
          <TouchableOpacity
            style={styles.connectBtnWrapper}
            onPress={handleConnect}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={
                connectState === 'connected' 
                  ? [Colors.secondary, '#16a34a'] 
                  : ['#3b82f6', '#1d4ed8']
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.connectBtn}
            >
              <Text style={styles.connectBtnText}>
                {connectState === 'idle' && 'Connect'}
                {connectState === 'connecting' && 'Connecting...'}
                {connectState === 'connected' && 'Connected'}
              </Text>
              
              {connectState === 'idle' && (
                <MaterialCommunityIcons name="radar" size={20} color="#fff" />
              )}
              {connectState === 'connecting' && (
                <Animated.View style={{ transform: [{ rotate: spin }] }}>
                  <MaterialCommunityIcons name="loading" size={20} color="#fff" />
                </Animated.View>
              )}
              {connectState === 'connected' && (
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
              )}
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.skipBtn}
            onPress={() => navigation.replace('AppMain')}
          >
            <Text style={styles.skipBtnText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </main>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  glowOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'radial-gradient(circle at center, rgba(173, 198, 255, 0.05) 0%, transparent 70%)',
  },
  main: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.onSurface,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  radarContainer: {
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginVertical: 10,
  },
  pulseCircle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
  },
  btIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.surfaceContainer,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
    zIndex: 5,
  },
  illustrationCard: {
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginVertical: 10,
  },
  illustrationBg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  signalLines: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: 'rgba(11, 15, 25, 0.6)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  wifiIcon: {
    marginRight: 6,
  },
  signalText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  devicesSection: {
    marginVertical: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 12,
    paddingLeft: 4,
  },
  deviceButton: {
    width: '100%',
    marginBottom: 12,
  },
  deviceCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  deviceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deviceIconBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deviceName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.onSurface,
  },
  deviceStatus: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1,
  },
  skeletonCard: {
    width: '100%',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    flexDirection: 'row',
    alignItems: 'center',
    opacity: 0.35,
    gap: 12,
  },
  skeletonIcon: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: Colors.surfaceContainerHighest,
  },
  skeletonTexts: {
    flex: 1,
    gap: 6,
  },
  skeletonTitle: {
    height: 14,
    borderRadius: 4,
    backgroundColor: Colors.surfaceContainerHighest,
    width: '50%',
  },
  skeletonSubtitle: {
    height: 10,
    borderRadius: 4,
    backgroundColor: Colors.surfaceContainerHighest,
    width: '30%',
  },
  actionSection: {
    marginTop: 10,
  },
  connectBtnWrapper: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  connectBtn: {
    height: 56,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  connectBtnText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  skipBtn: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  skipBtnText: {
    color: Colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '600',
  },
});
