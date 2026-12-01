import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./src/navigation/RootNavigator";
import { FavoritesProvider } from "./src/context/FavoritesContext";
import { UserProvider } from "./src/context/UserContext";
import { HistoryProvider } from "./src/context/HistoryContext";

export default function App() {
  return (
    <UserProvider>
      <FavoritesProvider>
        <HistoryProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </HistoryProvider>
      </FavoritesProvider>
    </UserProvider>
  );
}