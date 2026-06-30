import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import CircularGauge from '../components/CircularGauge';

export default function LiveSensorsScreen() {
  const [speed, setSpeed] = useState(0);
  const [rpm, setRpm] = useState(800);
  const [gear, setGear] = useState('N');
  const [engineLoad, setEngineLoad] = useState(12);

  // Derive gear and RPM based on speed for simulation
  const handleSpeedChange = (value) => {
    const targetSpeed = Math.round(value);
    setSpeed(targetSpeed);

    // Simulated Gear logic
    let targetGear = 'N';
    let targetRpm = 800;

    if (targetSpeed === 0) {
      targetGear = 'N';
      targetRpm = 800;
    } else if (targetSpeed > 0 && targetSpeed <= 20) {
      targetGear = '1';
      targetRpm = 800 + (targetSpeed / 20) * 1800;
    } else if (targetSpeed > 20 && targetSpeed <= 45) {
      targetGear = '2';
      targetRpm = 1200 + ((targetSpeed - 20) / 25) * 1600;
    } else if (targetSpeed > 45 && targetSpeed <= 75) {
      targetGear = '3';
      targetRpm = 1400 + ((targetSpeed - 45) / 30) * 1700;
    } else if (targetSpeed > 75 && targetSpeed <= 110) {
      targetGear = '4';
      targetRpm = 1600 + ((targetSpeed - 75) / 35) * 1800;
    } else {
      targetGear = 'D';
      targetRpm = 1800 + ((targetSpeed - 110) / 30) * 1200;
    }

    setRpm(Math.round(targetRpm));
    
    // Simulate Engine Load based on speed & gear
    const load = Math.round(10 + (targetSpeed / 140) * 60 + (targetRpm / 3000) * 10);
    setEngineLoad(load > 100 ? 100 : load);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header App Bar */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.headerIconBtn}>
            <Ionicons name="menu-outline" size={26} color={Colors.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>AutoSense</Text>
        </View>
        <View style={styles.profileContainer}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAAIayBTFEGwp-eUfYknxqoY8Yf0YQVhE2l_JmYLA9kjvzcZ6fQAtuIhyTWGXhxp4JJiYiWrl5DiQ920sF-I_lWJQf6D1_fqlwQ7fx3Q3jT71UA7yFPgfg1Pe-ym7MXOz4fBuzWgNfGtsiW0A09F9XS_7OB5ngd0pMKTlDI_3Ov0kJcYpvgbH-_KwdD-u3bD64ddFwiF_wkoYIHLoOZo13xo5TMnrbQVn2qVIyGHuwL7ZNBOfwE9p3AOZ_x7V1DeOs061yX3zpGvOJ' }}
            style={styles.profileImage}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Speedometer Gauge Widget */}
        <GlassCard style={styles.speedoCard} contentStyle={styles.speedoCardContent}>
          <CircularGauge
            size={240}
            strokeWidth={14}
            progress={speed / 140} // normalized
            color={Colors.primary}
            isArc={true}
            valueText={speed.toString()}
            subText="km/h"
            valueStyle={styles.speedText}
            subTextStyle={styles.speedUnitText}
          />
          
          {/* Sub-gauge metrics: RPM, Gear, Fuel */}
          <View style={styles.gaugeMetricsRow}>
            <View style={styles.gaugeMetricItem}>
              <Text style={styles.gaugeMetricLabel}>RPM</Text>
              <Text style={[styles.gaugeMetricVal, { color: Colors.secondary }]}>{rpm}</Text>
            </View>
            <View style={styles.gaugeMetricDivider} />
            <View style={styles.gaugeMetricItem}>
              <Text style={styles.gaugeMetricLabel}>GEAR</Text>
              <Text style={styles.gaugeMetricVal}>{gear}</Text>
            </View>
            <View style={styles.gaugeMetricDivider} />
            <View style={styles.gaugeMetricItem}>
              <Text style={styles.gaugeMetricLabel}>FUEL</Text>
              <Text style={[styles.gaugeMetricVal, { color: Colors.secondary }]}>85%</Text>
            </View>
          </View>
        </GlassCard>

        {/* Interactive Telemetry Throttle Slider */}
        <View style={styles.simulatorCard}>
          <GlassCard contentStyle={styles.simulatorContent}>
            <View style={styles.simulatorHeader}>
              <MaterialCommunityIcons name="gamepad-variant" size={20} color={Colors.primary} />
              <Text style={styles.simulatorTitle}>Telemetry Simulator</Text>
            </View>
            <Text style={styles.simulatorSubtitle}>Slide to simulate engine throttle and vehicle speed</Text>
            
            {/* Custom slider rendering */}
            <View style={styles.sliderBox}>
              <View style={styles.sliderTicksRow}>
                <Text style={styles.tickText}>0</Text>
                <Text style={styles.tickText}>40</Text>
                <Text style={styles.tickText}>80</Text>
                <Text style={styles.tickText}>120</Text>
                <Text style={styles.tickText}>140</Text>
              </View>
              
              {/* Custom simple slide element or fallback */}
              {/* Native React Native Slider */}
              <View style={styles.nativeSliderWrapper}>
                <View style={styles.sliderTrackBg} />
                <View style={[styles.sliderTrackFill, { width: `${(speed / 140) * 100}%` }]} />
                {/* Touch-handling simulated knob via built-in touchable or slider */}
                {/* To ensure it runs out-of-the-box we render a custom touch bar */}
                <View style={styles.interactiveArea}>
                  <TouchableOpacity
                    style={styles.touchBar}
                    activeOpacity={1}
                    onPress={(e) => {
                      const xCoord = e.nativeEvent.locationX;
                      const percentage = Math.max(0, Math.min(1, xCoord / 260));
                      handleSpeedChange(percentage * 140);
                    }}
                  />
                  <View style={[styles.sliderKnob, { left: `${(speed / 140) * 94}%` }]} />
                </View>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* AI Diagnostics Banner */}
        <GlassCard style={styles.aiCard} contentStyle={styles.aiCardContent}>
          <View style={styles.aiHeader}>
            <MaterialCommunityIcons name="auto-awesome" size={18} color={Colors.primary} />
            <Text style={styles.aiTitle}>AI Diagnostics</Text>
          </View>
          <Text style={styles.aiBody}>
            Engine performance is optimal. Fuel efficiency is currently <Text style={{ color: Colors.secondary, fontWeight: '700' }}>+4.2%</Text> higher than your average commute.
          </Text>
        </GlassCard>

        {/* Engine Load widget */}
        <GlassCard style={styles.loadCard} contentStyle={styles.loadContent}>
          <View style={styles.loadHeader}>
            <Text style={styles.loadLabel}>Engine Load</Text>
            <Text style={[styles.loadValue, { color: Colors.primaryDim }]}>{engineLoad}%</Text>
          </View>
          <View style={styles.loadProgressTrack}>
            <View style={[styles.loadProgressFill, { width: `${engineLoad}%` }]} />
          </View>
        </GlassCard>

        {/* Coolant & Battery Info Grid */}
        <View style={styles.metricsGrid}>
          <GlassCard style={styles.metricCard} contentStyle={styles.metricContent}>
            <Text style={styles.metricCardLabel}>Coolant</Text>
            <Text style={styles.metricCardVal}>91°C</Text>
          </GlassCard>
          
          <GlassCard style={styles.metricCard} contentStyle={styles.metricContent}>
            <Text style={styles.metricCardLabel}>Battery</Text>
            <Text style={styles.metricCardVal}>13.8V</Text>
          </GlassCard>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primaryDim,
    letterSpacing: -1,
  },
  profileContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
    gap: 16,
  },
  speedoCard: {
    alignItems: 'center',
  },
  speedoCardContent: {
    paddingVertical: 24,
    alignItems: 'center',
    width: '100%',
  },
  speedText: {
    fontSize: 54,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  speedUnitText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: -4,
  },
  gaugeMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '90%',
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  gaugeMetricItem: {
    alignItems: 'center',
  },
  gaugeMetricLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  gaugeMetricVal: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  gaugeMetricDivider: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  simulatorCard: {},
  simulatorContent: {
    padding: 16,
  },
  simulatorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  simulatorTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  simulatorSubtitle: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginBottom: 16,
  },
  sliderBox: {
    marginTop: 8,
  },
  sliderTicksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 8,
  },
  tickText: {
    fontSize: 10,
    color: Colors.onSurfaceVariant,
    fontWeight: '600',
  },
  nativeSliderWrapper: {
    height: 32,
    justifyContent: 'center',
    position: 'relative',
  },
  sliderTrackBg: {
    height: 6,
    backgroundColor: Colors.surfaceContainer,
    borderRadius: 3,
    width: '100%',
  },
  sliderTrackFill: {
    height: 6,
    backgroundColor: Colors.primary,
    borderRadius: 3,
    position: 'absolute',
  },
  interactiveArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 32,
    justifyContent: 'center',
  },
  touchBar: {
    height: '100%',
    width: '100%',
  },
  sliderKnob: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.onSurface,
    borderWidth: 2,
    borderColor: Colors.primary,
    top: 6,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  aiCard: {
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  aiCardContent: {
    padding: 16,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  aiTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryDim,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  aiBody: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 20,
  },
  loadCard: {},
  loadContent: {
    padding: 16,
  },
  loadHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  loadLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
  },
  loadValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  loadProgressTrack: {
    height: 4,
    backgroundColor: Colors.surfaceContainer,
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  metricCard: {
    flex: 1,
  },
  metricContent: {
    padding: 14,
  },
  metricCardLabel: {
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  metricCardVal: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.onSurface,
  },
});
