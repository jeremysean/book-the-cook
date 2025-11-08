import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";

import ServiceListScreen from "../screens/ServiceListScreen";
import ServiceDetailScreen from "../screens/ServiceDetailScreen";
import MyBookingsScreen from "../screens/MyBookingsScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const ServicesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ServiceList" component={ServiceListScreen} />
      <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
    </Stack.Navigator>
  );
};

const TabIcon = ({ label, focused }) => {
  const icons = {
    Services: "🍽️",
    "My Bookings": "📅",
  };

  return (
    <Text
      style={{
        fontSize: 24,
        opacity: focused ? 1 : 0.5,
      }}
    >
      {icons[label]}
    </Text>
  );
};

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => (
          <TabIcon label={route.name} focused={focused} />
        ),
        tabBarActiveTintColor: "#e74c3c",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: "#f0f0f0",
          backgroundColor: "#fff",
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      })}
    >
      <Tab.Screen
        name="Services"
        component={ServicesStack}
        options={{
          tabBarLabel: "Restaurants",
        }}
      />
      <Tab.Screen
        name="My Bookings"
        component={MyBookingsScreen}
        options={{
          tabBarLabel: "My Bookings",
        }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
