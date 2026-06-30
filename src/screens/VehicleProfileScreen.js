import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import GlassCard from '../components/GlassCard';

export default function VehicleProfileScreen({ navigation }) {
  const [isEditing, setIsEditing] = useState(false);
  
  // Profile state
  const [make, setMake] = useState('Toyota');
  const [model, setModel] = useState('Fortuner');
  const [year, setYear] = useState('2022');
  const [plate, setPlate] = useState('KA-03-MR-1234');
  const [mileage, setMileage] = useState('48,530');
  const [engine, setEngine] = useState('2.8L Diesel Turbo');
  const [vin, setVin] = useState('MHF1A39C4E004561');

  const handleEditToggle = () => {
    if (isEditing) {
      // Save logic (we could persist it)
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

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
        <Text style={styles.headerTitle}>Vehicle Profile</Text>
        <TouchableOpacity 
          style={styles.editBtn}
          onPress={handleEditToggle}
          activeOpacity={0.8}
        >
          <Text style={styles.editBtnText}>{isEditing ? 'Save' : 'Edit'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Car Illustration Area */}
        <View style={styles.illustrationSection}>
          <View style={styles.carIconBox}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApK8PcNuf5CIdIFBBVL-PwxJbpT8UHnmd0q2d_8iQgbMuGYS6Q9Jw4FOJALKqv4hcPr4AYW2jsgeKKHw4S_4B5K_oAo1b_lqKumvkrsylOGelRRy-aWjDzoj-zAbi_hrMTsd4_aivyQtLPWY3A1stkGOris-x356bB-MglCtB3l3LeDcfpi1vI9eV1sz0ChcahAf5-nvwyJSh2RMeJgaqvEV9V0fTJMvOGg4bPfq1KfInEjyJ1Ns7PN3imjepyrb1BMYsUlhd8A19h' }}
              style={styles.carImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.carName}>{make} {model}</Text>
          <Text style={styles.carSub}>{year} • {engine}</Text>
        </View>

        {/* Specifications Form/Grid */}
        <View style={styles.specSection}>
          <Text style={styles.sectionTitle}>Specifications</Text>
          
          <GlassCard style={styles.formCard} contentStyle={styles.formCardContent}>
            
            {/* Make Input */}
            <View style={styles.formRow}>
              <Text style={styles.formLabel}>Make</Text>
              {isEditing ? (
                <TextInput
                  style={styles.formInput}
                  value={make}
                  onChangeText={setMake}
                  placeholderTextColor={Colors.onSurfaceVariant}
                />
              ) : (
                <Text style={styles.formValue}>{make}</Text>
              )}
            </View>

            <View style={styles.rowDivider} />

            {/* Model Input */}
            <View style={styles.formRow}>
              <Text style={styles.formLabel}>Model</Text>
              {isEditing ? (
                <TextInput
                  style={styles.formInput}
                  value={model}
                  onChangeText={setModel}
                  placeholderTextColor={Colors.onSurfaceVariant}
                />
              ) : (
                <Text style={styles.formValue}>{model}</Text>
              )}
            </View>

            <View style={styles.rowDivider} />

            {/* Year Input */}
            <View style={styles.formRow}>
              <Text style={styles.formLabel}>Year</Text>
              {isEditing ? (
                <TextInput
                  style={styles.formInput}
                  value={year}
                  onChangeText={setYear}
                  keyboardType="numeric"
                  placeholderTextColor={Colors.onSurfaceVariant}
                />
              ) : (
                <Text style={styles.formValue}>{year}</Text>
              )}
            </View>

            <View style={styles.rowDivider} />

            {/* Engine Type */}
            <View style={styles.formRow}>
              <Text style={styles.formLabel}>Engine</Text>
              {isEditing ? (
                <TextInput
                  style={styles.formInput}
                  value={engine}
                  onChangeText={setEngine}
                  placeholderTextColor={Colors.onSurfaceVariant}
                />
              ) : (
                <Text style={styles.formValue}>{engine}</Text>
              )}
            </View>

            <View style={styles.rowDivider} />

            {/* Plate Number */}
            <View style={styles.formRow}>
              <Text style={styles.formLabel}>Plate No</Text>
              {isEditing ? (
                <TextInput
                  style={styles.formInput}
                  value={plate}
                  onChangeText={setPlate}
                  autoCapitalize="characters"
                  placeholderTextColor={Colors.onSurfaceVariant}
                />
              ) : (
                <Text style={styles.formValue}>{plate}</Text>
              )}
            </View>

            <View style={styles.rowDivider} />

            {/* Odometer */}
            <View style={styles.formRow}>
              <Text style={styles.formLabel}>Odometer</Text>
              {isEditing ? (
                <TextInput
                  style={styles.formInput}
                  value={mileage}
                  onChangeText={setMileage}
                  placeholder="e.g. 48,530"
                  keyboardType="numeric"
                  placeholderTextColor={Colors.onSurfaceVariant}
                />
              ) : (
                <Text style={styles.formValue}>{mileage} km</Text>
              )}
            </View>

            <View style={styles.rowDivider} />

            {/* VIN */}
            <View style={styles.formRow}>
              <Text style={styles.formLabel}>VIN Code</Text>
              {isEditing ? (
                <TextInput
                  style={styles.formInput}
                  value={vin}
                  onChangeText={setVin}
                  autoCapitalize="characters"
                  placeholderTextColor={Colors.onSurfaceVariant}
                />
              ) : (
                <Text style={styles.formValue}>{vin}</Text>
              )}
            </View>

          </GlassCard>
        </View>

        {/* Sync Info */}
        <View style={styles.syncInfoBox}>
          <Ionicons name="cloud-done-outline" size={18} color={Colors.secondary} />
          <Text style={styles.syncInfoText}>Profile sync active via Aether Cloud Service</Text>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  editBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  editBtnText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  illustrationSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  carIconBox: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  carImage: {
    width: '80%',
    height: '100%',
  },
  carName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: 4,
  },
  carSub: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
  },
  specSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    marginBottom: 12,
    paddingLeft: 2,
  },
  formCard: {},
  formCardContent: {
    paddingVertical: 4,
    paddingHorizontal: 16,
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 48,
  },
  formLabel: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    fontWeight: '500',
  },
  formValue: {
    fontSize: 14,
    color: Colors.onSurface,
    fontWeight: '600',
  },
  formInput: {
    width: '60%',
    height: 38,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 6,
    backgroundColor: Colors.surfaceContainerLowest,
    color: Colors.onSurface,
    textAlign: 'right',
    paddingHorizontal: 10,
    fontSize: 14,
    fontWeight: '600',
  },
  rowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  syncInfoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  syncInfoText: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    opacity: 0.8,
  },
});
