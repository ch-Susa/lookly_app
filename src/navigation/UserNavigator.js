import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import UserTabNavigator from "./UserTabNavigator";
import ProductDetailScreen from "../screens/user/ProductDetailScreen";
import StoreDetailScreen from "../screens/user/StoreDetailScreen";
import StoreProductsScreen from "../screens/user/StoreProductsScreen";
import EditProfileScreen from "../screens/user/EditProfileScreen";
import HistoryScreen from "../screens/user/HistoryScreen";
import SettingsScreen from "../screens/user/SettingsScreen";

const Stack = createNativeStackNavigator();

export default function UserNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="UserTabs"
        component={UserTabNavigator}
      />

      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
      />

      <Stack.Screen
        name="StoreDetail"
        component={StoreDetailScreen}
      />

      <Stack.Screen
        name="StoreProducts"
        component={StoreProductsScreen}
      />

      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
      />

      <Stack.Screen
        name="History"
        component={HistoryScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ headerShown: false }}
      />

    </Stack.Navigator>
  );
}