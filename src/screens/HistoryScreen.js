import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import GlassCard from '../components/GlassCard';

export default function HistoryScreen({ navigation }) {
  const timelineEvents = [
    {
      id: 1,
      title: 'Full System Scan',
      status: 'Healthy',
      statusColor: Colors.secondary,
      date: 'Today, 10:45 AM',
      description: 'Completed automated OBD diagnostics scan. 0 active trouble codes (DTC) detected. Emissions systems ready.',
      icon: 'check-circle-outline',
      iconColor: Colors.secondary,
    },
    {
      id: 2,
      title: 'Engine Oil Service Alert',
      status: 'Attention Required',
      statusColor: Colors.tertiary,
      date: '2 weeks ago',
      description: 'Calculated oil life at 12%. Service interval threshold reached. Please schedule oil and filter replacement within 800 km.',
      icon: 'oil-lamp',
      iconColor: Colors.tertiary,
    },
    {
      id: 3,
      title: 'Battery Health Scan',
      status: 'Optimal',
      statusColor: Colors.primaryDim,
      date: '1 month ago',
      description: 'Battery output at 13.9V under load. Cranking ability tested at 98% efficiency. Temperature specs nominal.',
      icon: 'battery-heart-variant',
      iconColor: Colors.primaryDim,
    },
    {
      id: 4,
      title: 'Routine Maintenance (45k km)',
      status: 'Completed',
      statusColor: Colors.onSurfaceVariant,
      date: '3 months ago',
      description: 'Spark plugs replaced, cabin air filter renewed, and brake fluid flushed. Work performed at authorized Toyota Service Center.',
      icon: 'tools',
      iconColor: Colors.onSurfaceVariant,
    },
  ];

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
          <Text style={styles.title}>Health History</Text>
          <Text style={styles.subtitle}>Maintenance logs and scan history</Text>
        </View>

        {/* Quick Link Card for Diagnostic Trouble Codes */}
        <TouchableOpacity
          style={styles.dtcCardWrapper}
          onPress={() => navigation.navigate('FaultHistory')}
          activeOpacity={0.8}
        >
          <GlassCard style={styles.dtcCard} contentStyle={styles.dtcContent}>
            <View style={styles.dtcLeft}>
              <View style={styles.dtcIconBg}>
                <MaterialCommunityIcons name="alert-octagon" size={22} color={Colors.error} />
              </View>
              <View>
                <Text style={styles.dtcTitle}>Diagnostic Trouble Codes (DTC)</Text>
                <Text style={styles.dtcSubtitle}>View active faults and logs</Text>
              </View>
            </View>
            <View style={styles.dtcRight}>
              <View style={styles.faultCountBadge}>
                <Text style={styles.faultCountText}>0</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.onSurfaceVariant} />
            </View>
          </GlassCard>
        </TouchableOpacity>

        {/* Timeline List */}
        <View style={styles.timelineSection}>
          <Text style={styles.sectionTitle}>Timeline</Text>
          
          <View style={styles.timelineContainer}>
            {timelineEvents.map((event, index) => (
              <View key={event.id} style={styles.timelineItem}>
                
                {/* Timeline vertical bar */}
                <View style={styles.leftCol}>
                  <View style={[styles.timelineNode, { borderColor: event.statusColor }]}>
                    <MaterialCommunityIcons name={event.icon} size={16} color={event.iconColor} />
                  </View>
                  {index < timelineEvents.length - 1 && (
                    <View style={styles.timelineLine} />
                  )}
                </View>

                {/* Timeline content bubble */}
                <View style={styles.rightCol}>
                  <GlassCard style={styles.eventCard} contentStyle={styles.eventCardContent}>
                    <View style={styles.eventHeader}>
                      <Text style={styles.eventTitle}>{event.title}</Text>
                      <Text style={styles.eventDate}>{event.date}</Text>
                    </View>
                    <View style={styles.statusBadgeRow}>
                      <View style={[styles.statusBadge, { backgroundColor: `${event.statusColor}15` }]}>
                        <Text style={[styles.statusBadgeText, { color: event.statusColor }]}>
                          {event.status}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.eventDesc}>{event.description}</Text>
                  </GlassCard>
                </View>

              </View>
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
  dtcCardWrapper: {
    marginBottom: 24,
  },
  dtcCard: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  dtcContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  dtcLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dtcIconBg: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dtcTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.onSurface,
  },
  dtcSubtitle: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  dtcRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  faultCountBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.surfaceContainerHighest,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faultCountText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
  },
  timelineSection: {},
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    marginBottom: 16,
  },
  timelineContainer: {
    paddingLeft: 4,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  leftCol: {
    alignItems: 'center',
    marginRight: 16,
  },
  timelineNode: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginVertical: 4,
  },
  rightCol: {
    flex: 1,
  },
  eventCard: {
    width: '100%',
  },
  eventCardContent: {
    padding: 14,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 6,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  eventDate: {
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    opacity: 0.8,
  },
  statusBadgeRow: {
    flexDirection: 'row',
    marginTop: 6,
    marginBottom: 10,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  eventDesc: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
  },
});
