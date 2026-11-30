
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import colors from "../constants/colors";

import StoreHomeScreen from "../screens/store/StoreHomeScreen";
import StoreProductsScreen from "../screens/store/StoreProductsScreen";
import StoreProfileScreen from "../screens/store/StoreProfileScreen";

const Tab = createBottomTabNavigator();

export default function StoreNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Panel"
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.secondary,
        tabBarInactiveTintColor: colors.textSecondary,

        tabBarStyle: {
          height: 65,
          paddingTop: 7,
          paddingBottom: 8,
          backgroundColor: colors.white,
          borderTopColor: "#EAE6F1",
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          if (route.name === "Panel") {
            iconName = focused ? "grid" : "grid-outline";
          } else if (route.name === "Productos") {
            iconName = focused ? "pricetags" : "pricetags-outline";
          } else if (route.name === "Mi tienda") {
            iconName = focused ? "storefront" : "storefront-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Panel" component={StoreHomeScreen} />
      <Tab.Screen name="Productos" component={StoreProductsScreen} />
      <Tab.Screen name="Mi tienda" component={StoreProfileScreen} />
    </Tab.Navigator>
  );
}
