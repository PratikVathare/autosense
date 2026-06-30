import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import GlassCard from '../components/GlassCard';

export default function AIAnalysisScreen({ navigation }) {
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
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOP6ioTXcMUg68Gw4qfCQ_F0tEBBgEmHP_3wkxUmDApHUMXhy70MeuA52hpTc9ShO37JNIbbjD-e84_nF5l8k_cwOA1PaLCHZbHCz2rqdGmxvxO3EsU17tPVLqikRPat35IXbtQH2O-zA-2QkbezyU7vOAnZqcPGUIm_lO2zyDJTwkOl38Uvr6uRfZZINAEaiFDD62HOq5l7musVcBUtGTjDLX1bNqe9EyG5iuT7y2n9uuTyyDOTCU26AdiD_vGgx5gonX5QwWNEN9' }}
            style={styles.profileImage}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Vehicle Health Report</Text>
          <Text style={styles.subtitle}>Real-time AI telemetry analysis</Text>
        </View>

        {/* Large AI Score Card */}
        <GlassCard style={styles.scoreCard} contentStyle={styles.scoreCardContent}>
          <View style={styles.scoreHeader}>
            <View>
              <Text style={styles.scoreLabel}>System Status</Text>
              <Text style={[styles.scoreStatus, { color: Colors.secondary }]}>Current Condition: Healthy</Text>
            </View>
            <View style={styles.scoreSparkleBg}>
              <MaterialCommunityIcons name="auto-awesome" size={22} color={Colors.secondary} />
            </View>
          </View>

          <View style={styles.scoreMetricsRow}>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>Fault Probability</Text>
              <Text style={styles.metricVal}>3%</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>Confidence</Text>
              <Text style={styles.metricVal}>98%</Text>
            </View>
          </View>

          {/* Probability Indicator Slider */}
          <View style={styles.sliderContainer}>
            <View style={styles.sliderLabelRow}>
              <Text style={styles.sliderLabel}>Critical</Text>
              <Text style={styles.sliderLabel}>Nominal</Text>
            </View>
            <View style={styles.sliderTrack}>
              <View style={[styles.sliderFill, { width: '97%', backgroundColor: Colors.secondary }]} />
            </View>
          </View>
        </GlassCard>

        {/* Bento Layout: Insights & Recommendations */}
        <View style={styles.bentoContainer}>
          {/* AI Explanation Card */}
          <GlassCard style={styles.bentoItem} contentStyle={styles.bentoContent}>
            <View style={styles.bentoHeader}>
              <MaterialCommunityIcons name="brain" size={20} color={Colors.primary} />
              <Text style={styles.bentoTitle}>AI Reasoning</Text>
            </View>
            <Text style={styles.bentoBody}>
              No abnormal sensor patterns detected. Engine load and coolant temp are optimal. Cross-referenced with 15k similar vehicle profiles; performance remains within top 5th percentile.
            </Text>
          </GlassCard>

          {/* Actionable Items Card */}
          <GlassCard style={styles.bentoItem} contentStyle={styles.bentoContent}>
            <View style={styles.actionItems}>
              <View style={styles.actionRow}>
                <Ionicons name="checkmark-circle-sharp" size={26} color={Colors.primary} />
                <View>
                  <Text style={styles.actionLabel}>Recommended Action</Text>
                  <Text style={[styles.actionVal, { color: Colors.primaryDim }]}>Continue Driving</Text>
                </View>
              </View>
              
              <View style={styles.divider} />
              
              <View style={styles.actionRow}>
                <Ionicons name="time" size={26} color={Colors.tertiary} />
                <View>
                  <Text style={styles.actionLabel}>Maintenance Window</Text>
                  <Text style={styles.actionVal}>800 km</Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Detailed Metrics Grid */}
        <View style={styles.metricsSection}>
          <Text style={styles.sectionTitle}>Key Telemetry</Text>
          <View style={styles.metricsGrid}>
            
            {/* Coolant */}
            <GlassCard style={styles.metricCard} contentStyle={styles.metricCardContent}>
              <View style={styles.metricIconBox}>
                <MaterialCommunityIcons name="thermometer" size={20} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.metricGridLabel}>Coolant</Text>
                <Text style={styles.metricGridValue}>92°C</Text>
              </View>
            </GlassCard>

            {/* Oil Pressure */}
            <GlassCard style={styles.metricCard} contentStyle={styles.metricCardContent}>
              <View style={styles.metricIconBox}>
                <MaterialCommunityIcons name="oil-pressure" size={20} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.metricGridLabel}>Oil Pressure</Text>
                <Text style={styles.metricGridValue}>45 PSI</Text>
              </View>
            </GlassCard>

            {/* Voltage */}
            <GlassCard style={styles.metricCard} contentStyle={styles.metricCardContent}>
              <View style={styles.metricIconBox}>
                <MaterialCommunityIcons name="lightning-bolt" size={20} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.metricGridLabel}>Voltage</Text>
                <Text style={styles.metricGridValue}>14.2V</Text>
              </View>
            </GlassCard>

            {/* Fuel Level */}
            <GlassCard style={styles.metricCard} contentStyle={styles.metricCardContent}>
              <View style={styles.metricIconBox}>
                <MaterialCommunityIcons name="gas-station" size={20} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.metricGridLabel}>Fuel Level</Text>
                <Text style={styles.metricGridValue}>65%</Text>
              </View>
            </GlassCard>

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
  },
  titleSection: {
    marginBottom: 20,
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
  scoreCard: {
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.25)',
  },
  scoreCardContent: {
    padding: 20,
  },
  scoreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primaryDim,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 4,
  },
  scoreStatus: {
    fontSize: 18,
    fontWeight: '700',
  },
  scoreSparkleBg: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreMetricsRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  metricItem: {
    flex: 1,
  },
  metricLabel: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    marginBottom: 4,
  },
  metricVal: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  sliderContainer: {
    marginTop: 8,
  },
  sliderLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  sliderLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  sliderTrack: {
    height: 8,
    backgroundColor: Colors.surfaceContainer,
    borderRadius: 4,
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
    borderRadius: 4,
  },
  bentoContainer: {
    gap: 16,
    marginBottom: 28,
  },
  bentoItem: {
    width: '100%',
  },
  bentoContent: {
    padding: 16,
  },
  bentoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  bentoTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryDim,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  bentoBody: {
    fontSize: 14,
    color: Colors.onSurface,
    lineHeight: 22,
  },
  actionItems: {
    gap: 12,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionLabel: {
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
  },
  actionVal: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.onSurface,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  metricsSection: {},
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCard: {
    width: '48%',
  },
  metricCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  metricIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricGridLabel: {
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    fontWeight: '500',
  },
  metricGridValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onSurface,
    marginTop: 2,
  },
});
