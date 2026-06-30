import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import screens and navigators
import SplashScreen from '../screens/SplashScreen';
import ConnectScreen from '../screens/ConnectScreen';
import TabNavigator from './TabNavigator';
import FaultHistoryScreen from '../screens/FaultHistoryScreen';
import VehicleProfileScreen from '../screens/VehicleProfileScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'fade_from_bottom',
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="ConnectVehicle" component={ConnectScreen} />
      <Stack.Screen name="AppMain" component={TabNavigator} />
      
      {/* Detail screens launched outside the tab bar context */}
      <Stack.Screen name="FaultHistory" component={FaultHistoryScreen} />
      <Stack.Screen name="VehicleProfile" component={VehicleProfileScreen} />
    </Stack.Navigator>
  );
}
