import React, { useState } from 'react';
import { StyleSheet, View, Text, Switch, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import GlassCard from '../components/GlassCard';

export default function SettingsScreen() {
  const [metricUnits, setMetricUnits] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [connectionType, setConnectionType] = useState('Bluetooth');

  const triggerBackup = () => {
    Alert.alert(
      'Backup Initiated',
      'Telemetry logs and maintenance history are being exported to Aether Cloud...',
      [{ text: 'OK' }]
    );
  };

  const clearCache = () => {
    Alert.alert(
      'Clear Cache',
      'Are you sure you want to clear local sensor logs? (This will not affect cloud-saved maintenance records).',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => Alert.alert('Cache cleared!') }
      ]
    );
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
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>App preferences and OBD adapter configuration</Text>
        </View>

        {/* General Preferences Group */}
        <View style={styles.groupContainer}>
          <Text style={styles.groupTitle}>General Preferences</Text>
          <GlassCard style={styles.settingsCard} contentStyle={styles.cardContent}>
            
            {/* Metric Units Switch */}
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialCommunityIcons name="ruler" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.rowText}>Metric Units</Text>
                  <Text style={styles.rowSubtext}>Use km/h, Celsius, and Litres</Text>
                </View>
              </View>
              <Switch
                value={metricUnits}
                onValueChange={setMetricUnits}
                trackColor={{ false: Colors.surfaceContainerHighest, true: Colors.primary }}
                thumbColor="#fff"
              />
            </View>

            <View style={styles.divider} />

            {/* Dark Mode Switch */}
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialCommunityIcons name="weather-night" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.rowText}>Dark Cockpit Theme</Text>
                  <Text style={styles.rowSubtext}>High contrast HUD dark mode</Text>
                </View>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: Colors.surfaceContainerHighest, true: Colors.primary }}
                thumbColor="#fff"
              />
            </View>

            <View style={styles.divider} />

            {/* Notifications Switch */}
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialCommunityIcons name="bell-ring" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.rowText}>Vehicle Alert Notifications</Text>
                  <Text style={styles.rowSubtext}>Real-time DTC and warning push alerts</Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: Colors.surfaceContainerHighest, true: Colors.primary }}
                thumbColor="#fff"
              />
            </View>

          </GlassCard>
        </View>

        {/* OBD Diagnostics Group */}
        <View style={styles.groupContainer}>
          <Text style={styles.groupTitle}>OBD Link Settings</Text>
          <GlassCard style={styles.settingsCard} contentStyle={styles.cardContent}>
            
            {/* Connection Type */}
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialCommunityIcons name="transit-connection-variant" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.rowText}>Connection Type</Text>
                  <Text style={styles.rowSubtext}>Bluetooth Low Energy (BLE)</Text>
                </View>
              </View>
              <View style={styles.selectorContainer}>
                <TouchableOpacity 
                  style={[styles.selectorBtn, connectionType === 'Bluetooth' && styles.selectorActive]}
                  onPress={() => setConnectionType('Bluetooth')}
                >
                  <Text style={[styles.selectorText, connectionType === 'Bluetooth' && styles.selectorTextActive]}>BLE</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.selectorBtn, connectionType === 'WiFi' && styles.selectorActive]}
                  onPress={() => setConnectionType('WiFi')}
                >
                  <Text style={[styles.selectorText, connectionType === 'WiFi' && styles.selectorTextActive]}>Wi-Fi</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Device Info */}
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialCommunityIcons name="bluetooth" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.rowText}>Connected Adapter</Text>
                  <Text style={styles.rowSubtext}>ESP32_OBD</Text>
                </View>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>ACTIVE</Text>
              </View>
            </View>

          </GlassCard>
        </View>

        {/* Data Management Group */}
        <View style={styles.groupContainer}>
          <Text style={groupStyle => styles.groupTitle}>Data Management</Text>
          <GlassCard style={styles.settingsCard} contentStyle={styles.cardContent}>
            
            {/* Backup Logs */}
            <TouchableOpacity style={styles.rowButton} onPress={triggerBackup} activeOpacity={0.8}>
              <View style={styles.rowLeft}>
                <MaterialCommunityIcons name="cloud-upload" size={20} color={Colors.primaryDim} />
                <View>
                  <Text style={styles.rowText}>Backup Diagnostic Logs</Text>
                  <Text style={styles.rowSubtext}>Upload sensor data history to Aether</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={Colors.onSurfaceVariant} />
            </TouchableOpacity>

            <View style={styles.divider} />

            {/* Clear Cache */}
            <TouchableOpacity style={styles.rowButton} onPress={clearCache} activeOpacity={0.8}>
              <View style={styles.rowLeft}>
                <MaterialCommunityIcons name="trash-can-outline" size={20} color={Colors.error} />
                <View>
                  <Text style={styles.rowText}>Clear Local Telemetry Cache</Text>
                  <Text style={styles.rowSubtext}>Free up device storage</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={Colors.onSurfaceVariant} />
            </TouchableOpacity>

          </GlassCard>
        </View>

        {/* Footer Info */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>AutoSense AI vehicle monitor</Text>
          <Text style={styles.footerVersion}>Version 1.0.0 (Build 26)</Text>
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
    gap: 20,
  },
  titleSection: {
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.onSurfaceVariant,
  },
  groupContainer: {},
  groupTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    marginBottom: 12,
    paddingLeft: 2,
  },
  settingsCard: {},
  cardContent: {
    paddingVertical: 4,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 58,
  },
  rowButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 58,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  rowText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.onSurface,
  },
  rowSubtext: {
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  selectorContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 8,
    padding: 2,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  selectorBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  selectorActive: {
    backgroundColor: Colors.primary,
  },
  selectorText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  selectorTextActive: {
    color: '#fff',
  },
  statusBadge: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: Colors.secondary,
    fontSize: 10,
    fontWeight: '700',
  },
  footerContainer: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 20,
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    opacity: 0.6,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  footerVersion: {
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    opacity: 0.4,
  },
});
