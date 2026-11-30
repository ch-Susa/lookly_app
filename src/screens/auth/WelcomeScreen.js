import React from "react";
import {View, Text, StyleSheet, Pressable, StatusBar,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../constants/colors";

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.background}
      />

      <View style={styles.content}>

        {/* LOGOTIPO */}
        <View style={styles.header}>
          <Text style={styles.logo}>lookly</Text>
          <Text style={styles.tagline}>
            TÚ MEJOR LOOK COMIENZA AQUÍ
          </Text>
        </View>

        {/* PRESENTACIÓN */}
        <View style={styles.hero}>

          <View style={styles.heroCard}>
            <Text style={styles.heroLabel}>
              DESCUBRE ALGO NUEVO
            </Text>

            <Text style={styles.heroTitle}>
              Tu estilo,{"\n"}
              tu búsqueda,{"\n"}
              <Text style={styles.highlight}>
                tu descubrimiento.
              </Text>
            </Text>

            <Text style={styles.heroDescription}>
              Encuentra prendas, explora tiendas
              y descubre nuevas formas de expresar
              tu estilo.
            </Text>

            <View style={styles.tags}>
              <Text style={styles.tag}>Prendas</Text>
              <Text style={styles.tag}>Tiendas</Text>
              <Text style={styles.tag}>Inspiración</Text>
            </View>
          </View>
        </View>

        {/* ACCIONES */}
        <View style={styles.actions}>
          <Pressable
            style={styles.primaryButton}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.primaryButtonText}>
              Iniciar sesión
            </Text>
          </Pressable>

          <Pressable
            style={styles.secondaryButton}
            onPress={() => navigation.navigate("Register")}
          >
            <Text style={styles.secondaryButtonText}>
              Crear una cuenta
            </Text>
          </Pressable>

          <Pressable
            style={styles.storeButton}
            onPress={() => navigation.navigate("StoreAccess")}
          >
            <Text style={styles.storeButtonText}>
              ¿Tienes una tienda? Accede aquí
            </Text>
          </Pressable>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 15,
    justifyContent: "space-between",
  },

  header: {
    alignItems: "center",
  },

  logo: {
    fontSize: 35,
    fontWeight: "800",
    color: colors.primary,
    letterSpacing: -1.5,
  },

  tagline: {
    fontSize: 9,
    letterSpacing: 2,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: "600",
  },

  hero: {
    justifyContent: "center",
    position: "relative",
  },

  heroCard: {
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 25,
    minHeight: 330,
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#171629",
    shadowOpacity: 0.07,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
  },

  heroLabel: {
    color: colors.secondary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 20,
  },

  heroTitle: {
    color: colors.primary,
    fontSize: 34,
    lineHeight: 43,
    fontWeight: "800",
    letterSpacing: -1,
  },

  highlight: {
    color: colors.secondary,
  },

  heroDescription: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 18,
  },

  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 22,
  },

  tag: {
    backgroundColor: "#F0ECFC",
    color: colors.secondary,
    fontSize: 11,
    fontWeight: "600",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    overflow: "hidden",
  },

  actions: {
    gap: 12,
  },

  primaryButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: "center",
  },

  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "700",
  },

  secondaryButton: {
    backgroundColor: colors.white,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E7E2F2",
  },

  secondaryButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "700",
  },

  storeButton: {
    alignItems: "center",
    paddingVertical: 8,
  },

  storeButtonText: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: "600",
  },
});
