import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet } from 'react-native';

// Screens
import HomeScreen from '../screens/HomeScreen';
import AddDesignerScreen from '../screens/AddDesignerScreen';
import EditDesignerScreen from '../screens/EditDesignerScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Explore" component={HomeScreen} />
      <Stack.Screen 
        name="EditDesigner" 
        component={EditDesignerScreen} 
        options={{
          headerShown: true,
          title: 'Edit Designer',
          headerTitleStyle: { fontWeight: '900' },
          headerShadowVisible: false,
        }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let icon;
            if (route.name === 'Home') {
              icon = '✨';
            } else if (route.name === 'Add') {
              icon = '➕';
            }
            return (
              <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
                <Text style={{ fontSize: focused ? 22 : 18 }}>{icon}</Text>
              </View>
            );
          },
          tabBarActiveTintColor: '#6200ee',
          tabBarInactiveTintColor: '#A0A0A0',
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '800',
            marginTop: 4,
            textTransform: 'uppercase',
            letterSpacing: 0.8,
          },
          tabBarStyle: {
            position: 'absolute',
            left: 24,
            right: 24,
            height: 76,
            backgroundColor: '#ffffff',
            borderRadius: 24,
            borderTopWidth: 0,
            paddingTop: 12,
            paddingBottom: 15,
            // Premium Shadows
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 12 },
            shadowOpacity: 0.15,
            shadowRadius: 18,
            elevation: 15,
          },
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} options={{ title: 'Explore' }} />
        <Tab.Screen name="Add" component={AddDesignerScreen} options={{ title: 'Add Designer' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
  },
  activeIconContainer: {
    backgroundColor: '#6200ee12', // Subtle brand background when active
  },
});
