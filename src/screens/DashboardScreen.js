import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image, Modal, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import CircularGauge from '../components/CircularGauge';

export default function DashboardScreen({ navigation }) {
  const [scanModalVisible, setScanModalVisible] = useState(false);
  const [scanState, setScanState] = useState('idle'); // idle, scanning, result
  const [isImperial, setIsImperial] = useState(false); // Can be toggled in settings, we will read from settings later

  // Simulated live telemetry ticking
  const [rpm, setRpm] = useState(2450);
  const [speed, setSpeed] = useState(63);
  const [throttle, setThrottle] = useState(18);
  const [engineLoad, setEngineLoad] = useState(42);

  useEffect(() => {
    // Keep telemetry ticking slightly to feel "alive"
    const interval = setInterval(() => {
      setRpm(prev => {
        const diff = Math.floor(Math.random() * 80) - 40;
        const next = prev + diff;
        return next > 2600 ? 2500 : next < 2300 ? 2400 : next;
      });
      setSpeed(prev => {
        const diff = Math.floor(Math.random() * 4) - 2;
        const next = prev + diff;
        return next > 75 ? 70 : next < 55 ? 60 : next;
      });
      setThrottle(prev => {
        const diff = Math.floor(Math.random() * 2) - 1;
        const next = prev + diff;
        return next > 25 ? 20 : next < 12 ? 15 : next;
      });
      setEngineLoad(prev => {
        const diff = Math.floor(Math.random() * 4) - 2;
        const next = prev + diff;
        return next > 50 ? 45 : next < 35 ? 40 : next;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const startScan = () => {
    setScanModalVisible(true);
    setScanState('scanning');
    
    // Simulate OBD scan
    setTimeout(() => {
      setScanState('result');
    }, 3000);
  };

  const closeScan = () => {
    setScanModalVisible(false);
    setScanState('idle');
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
        <TouchableOpacity 
          style={styles.profileContainer}
          onPress={() => navigation.navigate('VehicleProfile')}
          activeOpacity={0.8}
        >
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOP6ioTXcMUg68Gw4qfCQ_F0tEBBgEmHP_3wkxUmDApHUMXhy70MeuA52hpTc9ShO37JNIbbjD-e84_nF5l8k_cwOA1PaLCHZbHCz2rqdGmxvxO3EsU17tPVLqikRPat35IXbtQH2O-zA-2QkbezyU7vOAnZqcPGUIm_lO2zyDJTwkOl38Uvr6uRfZZINAEaiFDD62HOq5l7musVcBUtGTjDLX1bNqe9EyG5iuT7y2n9uuTyyDOTCU26AdiD_vGgx5gonX5QwWNEN9' }}
            style={styles.profileImage}
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Greetings Area */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingTitle}>Hello, Driver</Text>
          <View style={styles.connectedRow}>
            <View style={styles.pulseDot} />
            <Text style={styles.connectedStatus}>Vehicle Connected</Text>
            <Text style={styles.vehicleModel}>• Toyota Fortuner</Text>
          </View>
          <Text style={styles.updateTime}>Last Updated: 2 seconds ago</Text>
        </View>

        {/* Circular Health Gauge Section */}
        <View style={styles.gaugeSection}>
          <CircularGauge
            size={230}
            strokeWidth={12}
            progress={0.96}
            color={Colors.primary}
            valueText="96%"
            subText="Healthy"
          />
          
          {/* Health details */}
          <View style={styles.subDetailsRow}>
            <View style={styles.subDetailItem}>
              <Text style={styles.detailLabel}>Risk Level</Text>
              <Text style={[styles.detailValue, { color: Colors.secondary }]}>Low</Text>
            </View>
            <View style={styles.subDetailItem}>
              <Text style={styles.detailLabel}>AI Prediction</Text>
              <Text style={styles.detailValue}>Normal</Text>
            </View>
            <View style={styles.subDetailItem}>
              <Text style={styles.detailLabel}>Confidence</Text>
              <Text style={[styles.detailValue, { color: Colors.primary }]}>97.8%</Text>
            </View>
          </View>
        </View>

        {/* AI Recommendations Banner */}
        <View style={styles.sectionSpacing}>
          <GlassCard style={styles.aiCard} contentStyle={styles.aiCardContent}>
            <View style={styles.sparkleContainer}>
              <MaterialCommunityIcons name="auto-awesome" size={24} color={Colors.primaryDim} />
            </View>
            <View style={styles.aiTextContainer}>
              <View style={styles.aiTitleRow}>
                <Ionicons name="shield-checkmark" size={16} color={Colors.primary} style={{ marginRight: 4 }} />
                <Text style={styles.aiCardTitle}>AI Recommendation</Text>
              </View>
              <Text style={styles.aiCardText}>
                Everything looks normal. Drive safely. Next service recommended in approximately 800 km.
              </Text>
            </View>
          </GlassCard>
        </View>

        {/* Telemetry Grid */}
        <View style={styles.telemetrySection}>
          <Text style={styles.sectionTitle}>Live Telemetry</Text>
          <View style={styles.grid}>
            {/* RPM */}
            <GlassCard style={styles.gridItem} contentStyle={styles.itemContent}>
              <View style={styles.itemHeader}>
                <MaterialCommunityIcons name="speedometer" size={18} color={Colors.onSurfaceVariant} />
                <View style={styles.badgeLive}>
                  <Text style={styles.badgeTextLive}>LIVE</Text>
                </View>
              </View>
              <Text style={styles.itemLabel}>RPM</Text>
              <Text style={styles.itemValue}>{rpm}</Text>
            </GlassCard>

            {/* Coolant */}
            <GlassCard style={styles.gridItem} contentStyle={styles.itemContent}>
              <View style={styles.itemHeader}>
                <MaterialCommunityIcons name="thermometer" size={18} color={Colors.onSurfaceVariant} />
                <View style={styles.badgeNominal}>
                  <Text style={styles.badgeTextNominal}>NOMINAL</Text>
                </View>
              </View>
              <Text style={styles.itemLabel}>Coolant</Text>
              <Text style={styles.itemValue}>91°C</Text>
            </GlassCard>

            {/* Speed */}
            <GlassCard style={styles.gridItem} contentStyle={styles.itemContent}>
              <View style={styles.itemHeader}>
                <MaterialCommunityIcons name="car-speedlimiter" size={18} color={Colors.onSurfaceVariant} />
                <View style={styles.badgeGps}>
                  <Text style={styles.badgeTextGps}>GPS</Text>
                </View>
              </View>
              <Text style={styles.itemLabel}>Speed</Text>
              <Text style={styles.itemValue}>
                {speed} <Text style={styles.unitText}>{isImperial ? 'mph' : 'km/h'}</Text>
              </Text>
            </GlassCard>

            {/* Battery */}
            <GlassCard style={styles.gridItem} contentStyle={styles.itemContent}>
              <View style={styles.itemHeader}>
                <MaterialCommunityIcons name="battery-charging" size={18} color={Colors.onSurfaceVariant} />
                <View style={styles.badgeGps}>
                  <Text style={styles.badgeTextGps}>STABLE</Text>
                </View>
              </View>
              <Text style={styles.itemLabel}>Battery</Text>
              <Text style={styles.itemValue}>13.8V</Text>
            </GlassCard>

            {/* Throttle */}
            <GlassCard style={styles.gridItemFull} contentStyle={styles.itemContent}>
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Throttle</Text>
                <Text style={styles.progressValue}>{throttle}%</Text>
              </View>
              <View style={styles.progressBarTrack}>
                <View style={[styles.progressBarFill, { width: `${throttle}%` }]} />
              </View>
            </GlassCard>

            {/* Engine Load */}
            <GlassCard style={styles.gridItemFull} contentStyle={styles.itemContent}>
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Engine Load</Text>
                <Text style={styles.progressValue}>{engineLoad}%</Text>
              </View>
              <View style={styles.progressBarTrack}>
                <View style={[styles.progressBarFill, { width: `${engineLoad}%` }]} />
              </View>
            </GlassCard>

            {/* Fuel */}
            <GlassCard style={styles.gridItem} contentStyle={styles.itemContent}>
              <View style={styles.itemHeader}>
                <MaterialCommunityIcons name="gas-station" size={18} color={Colors.onSurfaceVariant} />
              </View>
              <Text style={styles.itemLabel}>Fuel</Text>
              <Text style={styles.itemValue}>65%</Text>
            </GlassCard>

            {/* MAF */}
            <GlassCard style={styles.gridItem} contentStyle={styles.itemContent}>
              <View style={styles.itemHeader}>
                <MaterialCommunityIcons name="air-filter" size={18} color={Colors.onSurfaceVariant} />
              </View>
              <Text style={styles.itemLabel}>MAF</Text>
              <Text style={styles.itemValue}>
                12.5 <Text style={styles.unitText}>g/s</Text>
              </Text>
            </GlassCard>
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity 
        style={styles.fab} 
        onPress={startScan}
        activeOpacity={0.8}
      >
        <Ionicons name="scan-outline" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Simulated OBD Scanning Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={scanModalVisible}
        onRequestClose={closeScan}
      >
        <View style={styles.modalOverlay}>
          <GlassCard style={styles.modalCard} contentStyle={styles.modalContent}>
            {scanState === 'scanning' ? (
              <View style={styles.scanStateBox}>
                <ActivityIndicator size="large" color={Colors.primary} style={{ marginBottom: 20 }} />
                <Text style={styles.modalTitle}>OBD Diagnostics Scan</Text>
                <Text style={styles.modalStatusText}>Reading vehicle ECU sensors...</Text>
              </View>
            ) : (
              <View style={styles.scanStateBox}>
                <Ionicons name="checkmark-circle" size={60} color={Colors.secondary} style={{ marginBottom: 12 }} />
                <Text style={styles.modalTitle}>Scan Complete</Text>
                <Text style={styles.modalStatusText}>No Diagnostic Trouble Codes (DTC) found.</Text>
                <View style={styles.scanResultDetails}>
                  <Text style={styles.resultText}>Systems Analyzed: 28</Text>
                  <Text style={styles.resultText}>Emissions Status: Ready</Text>
                  <Text style={styles.resultText}>Engine Control Unit: OK</Text>
                </View>
                <TouchableOpacity style={styles.closeBtn} onPress={closeScan}>
                  <Text style={styles.closeBtnText}>Done</Text>
                </TouchableOpacity>
              </View>
            )}
          </GlassCard>
        </View>
      </Modal>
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
    width: 38,
    height: 38,
    borderRadius: 19,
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
    paddingTop: 16,
    paddingBottom: 100, // Bottom padding to leave room for FAB and TabBar
  },
  greetingSection: {
    marginBottom: 20,
  },
  greetingTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  connectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
  },
  connectedStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.secondary,
  },
  vehicleModel: {
    fontSize: 14,
    color: Colors.onSurfaceVariant,
  },
  updateTime: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    opacity: 0.6,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 6,
  },
  gaugeSection: {
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 16,
  },
  subDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: 12,
    paddingVertical: 12,
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.04)',
  },
  subDetailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.onSurface,
  },
  sectionSpacing: {
    marginBottom: 24,
  },
  aiCard: {
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
  },
  aiCardContent: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  sparkleContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiTextContainer: {
    flex: 1,
  },
  aiTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  aiCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  aiCardText: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
  },
  telemetrySection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    width: '48%', // Approx half including gap
  },
  gridItemFull: {
    width: '100%',
  },
  itemContent: {
    padding: 14,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badgeLive: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeTextLive: {
    color: Colors.secondary,
    fontSize: 9,
    fontWeight: '700',
  },
  badgeNominal: {
    backgroundColor: 'rgba(225, 226, 236, 0.05)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeTextNominal: {
    color: Colors.onSurfaceVariant,
    fontSize: 9,
    fontWeight: '700',
    opacity: 0.6,
  },
  badgeGps: {
    backgroundColor: 'rgba(225, 226, 236, 0.05)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeTextGps: {
    color: Colors.onSurfaceVariant,
    fontSize: 9,
    fontWeight: '700',
    opacity: 0.6,
  },
  itemLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  itemValue: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  unitText: {
    fontSize: 13,
    fontWeight: '400',
    opacity: 0.6,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
  },
  progressValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  progressBarTrack: {
    height: 6,
    backgroundColor: Colors.surfaceContainer,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primaryDim,
    borderRadius: 3,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 99,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(11, 15, 25, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 340,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  modalContent: {
    padding: 24,
  },
  scanStateBox: {
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.onSurface,
    textAlign: 'center',
    marginBottom: 8,
  },
  modalStatusText: {
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: 20,
  },
  scanResultDetails: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    gap: 8,
  },
  resultText: {
    fontSize: 13,
    color: Colors.onSurface,
  },
  closeBtn: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
