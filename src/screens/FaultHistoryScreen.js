import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import GlassCard from '../components/GlassCard';

export default function FaultHistoryScreen({ navigation }) {
  const diagnosticCodes = [
    {
      code: 'P0300',
      title: 'Random/Multiple Cylinder Misfire Detected',
      severity: 'Warning',
      severityColor: Colors.tertiary,
      status: 'Archived',
      date: '3 months ago',
      description: 'The powertrain control module (PCM) detected misfires on multiple cylinders during a cold start.',
      resolution: 'Replaced spark plugs and ignition coils on Cylinder 2 and 4. System scanned and verified OK.',
    },
    {
      code: 'P0171',
      title: 'System Too Lean (Bank 1)',
      severity: 'Critical',
      severityColor: Colors.error,
      status: 'Resolved',
      date: '6 months ago',
      description: 'The engine fuel system is running lean on Bank 1, indicating too much air or insufficient fuel.',
      resolution: 'Cleaned Mass Air Flow (MAF) sensor and replaced intake manifold gasket. Air-fuel ratios normalized.',
    },
    {
      code: 'P0420',
      title: 'Catalyst System Efficiency Below Threshold',
      severity: 'Info',
      severityColor: Colors.primaryDim,
      status: 'Cleared',
      date: '1 year ago',
      description: 'Oxygen sensor values indicate three-way catalytic converter efficiency is below specifications.',
      resolution: 'O2 sensor replaced. Fuel trims checked. Fault cleared and did not reoccur.',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header App Bar */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <View style={styles.headerTitleBox}>
          <Text style={styles.headerTitle}>Fault History</Text>
          <Text style={styles.headerSubtitle}>Diagnostic Trouble Codes (DTC)</Text>
        </View>
        <View style={styles.emptyHeaderRight} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Active Status Banner */}
        <GlassCard style={styles.activeStatusCard} contentStyle={styles.activeStatusContent}>
          <View style={styles.okIconBox}>
            <Ionicons name="checkmark-shield" size={24} color={Colors.secondary} />
          </View>
          <View style={styles.okTextBox}>
            <Text style={styles.okTitle}>No Active DTCs</Text>
            <Text style={styles.okDesc}>
              Vehicle systems are running within normal parameters. No active check engine indicators detected.
            </Text>
          </View>
        </GlassCard>

        {/* Historical Codes Section */}
        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Archived Diagnostic Codes</Text>
          
          <View style={styles.codesList}>
            {diagnosticCodes.map((item) => (
              <GlassCard key={item.code} style={styles.codeCard} contentStyle={styles.codeCardContent}>
                
                {/* Card Title & Code Header */}
                <View style={styles.codeHeader}>
                  <View style={styles.codeBadge}>
                    <Text style={styles.codeText}>{item.code}</Text>
                  </View>
                  <View style={[styles.sevBadge, { backgroundColor: `${item.severityColor}15` }]}>
                    <Text style={[styles.sevBadgeText, { color: item.severityColor }]}>
                      {item.severity}
                    </Text>
                  </View>
                </View>

                {/* Code Title */}
                <Text style={styles.codeTitleText}>{item.title}</Text>
                
                {/* Metadata */}
                <View style={styles.metaRow}>
                  <Text style={styles.metaText}>Status: {item.status}</Text>
                  <Text style={styles.metaDivider}>•</Text>
                  <Text style={styles.metaText}>{item.date}</Text>
                </View>

                <View style={styles.divider} />

                {/* Details */}
                <View style={styles.detailsBox}>
                  <Text style={styles.detailLabel}>Description</Text>
                  <Text style={styles.detailText}>{item.description}</Text>
                  
                  <Text style={[styles.detailLabel, { marginTop: 10 }]}>Resolution</Text>
                  <Text style={styles.detailText}>{item.resolution}</Text>
                </View>

              </GlassCard>
            ))}
          </View>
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
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleBox: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  headerSubtitle: {
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    marginTop: 1,
  },
  emptyHeaderRight: {
    width: 40,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    gap: 20,
  },
  activeStatusCard: {
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  activeStatusContent: {
    flexDirection: 'row',
    padding: 16,
    gap: 16,
    alignItems: 'center',
  },
  okIconBox: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  okTextBox: {
    flex: 1,
  },
  okTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: 4,
  },
  okDesc: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
  },
  historySection: {},
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    marginBottom: 16,
  },
  codesList: {
    gap: 16,
  },
  codeCard: {},
  codeCardContent: {
    padding: 16,
  },
  codeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  codeBadge: {
    backgroundColor: Colors.surfaceContainerHighest,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  codeText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primaryDim,
    letterSpacing: 1.5,
  },
  sevBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  sevBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  codeTitleText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onSurface,
    lineHeight: 22,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  metaText: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    opacity: 0.8,
  },
  metaDivider: {
    color: Colors.onSurfaceVariant,
    opacity: 0.4,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginVertical: 12,
  },
  detailsBox: {},
  detailLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  detailText: {
    fontSize: 13,
    color: Colors.onSurface,
    lineHeight: 18,
    opacity: 0.95,
  },
});
