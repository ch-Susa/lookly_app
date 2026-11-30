
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../../constants/colors";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        lookly<Text style={styles.symbol}> ✳</Text>
      </Text>

      <Text style={styles.title}>Descubre tu estilo</Text>

      <Text style={styles.description}>
        Encuentra prendas, explora tendencias y descubre nuevas tiendas.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  logo: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.primary,
  },

  symbol: {
    color: colors.secondary,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.primary,
    marginTop: 25,
  },

  description: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginTop: 10,
  },
});
