import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import QRPaymentScreen from '../screens/QRPaymentScreen';
import MenuScreen from '../screens/MenuScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#1e1b4b', borderBottomWidth: 0, shadowColor: 'transparent', elevation: 0 },
        headerTitleStyle: { color: '#f8fafc', fontWeight: 'bold', fontSize: 20 },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#ec4899',
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: { 
          backgroundColor: '#0f111a', 
          borderTopWidth: 1, 
          borderTopColor: 'rgba(255,255,255,0.08)',
          paddingBottom: 8, 
          paddingTop: 8, 
          height: 65,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600', marginTop: -4 }
      }}
    >
      <Tab.Screen 
        name="Ana Sayfa" 
        component={HomeScreen} 
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={{ opacity: focused ? 1 : 0.7, transform: [{ scale: focused ? 1.15 : 1 }] }}>
              <Ionicons name={focused ? "home" : "home-outline"} color={color} size={size + 2} />
            </View>
          )
        }}
      />
      <Tab.Screen 
        name="Aylık Menü" 
        component={MenuScreen} 
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            // Kullanıcı zaten "Aylık Menü" sekmesindeyken butona tekrar basarsa bugüne dönmesi için
            navigation.navigate({ name: 'Aylık Menü', params: { refreshStamp: Date.now() }, merge: true });
          },
        })}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={{ opacity: focused ? 1 : 0.7, transform: [{ scale: focused ? 1.15 : 1 }] }}>
              <Ionicons name={focused ? "calendar" : "calendar-outline"} color={color} size={size + 2} />
            </View>
          )
        }}
      />
      <Tab.Screen 
        name="QR Kodum" 
        component={QRPaymentScreen} 
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={{ opacity: focused ? 1 : 0.7, transform: [{ scale: focused ? 1.15 : 1 }] }}>
              <Ionicons name={focused ? "qr-code" : "qr-code-outline"} color={color} size={size + 2} />
            </View>
          )
        }}
      />
    </Tab.Navigator>
  );
}
