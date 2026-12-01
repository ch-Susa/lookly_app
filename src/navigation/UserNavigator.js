import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import UserTabNavigator from "./UserTabNavigator";
import ProductDetailScreen from "../screens/user/ProductDetailScreen";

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
    </Stack.Navigator>
  );
}