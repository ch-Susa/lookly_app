
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";

export default function StoreDetailScreen({ route, navigation }) {
  const { storeName } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={23} color={colors.primary} />
        </Pressable>

        <Text style={styles.headerTitle}>Perfil de tienda</Text>
      </View>

      <View style={styles.storeIcon}>
        <Ionicons
          name="storefront-outline"
          size={54}
          color={colors.secondary}
        />
      </View>

      <Text style={styles.storeName}>{storeName}</Text>

      <Text style={styles.category}>Tienda de moda</Text>

      <View style={styles.rating}>
        <Ionicons name="star" size={19} color="#F5B544" />
        <Text style={styles.ratingText}>Nueva tienda</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Sobre la tienda</Text>

      <Text style={styles.description}>
        Descubre las prendas y accesorios disponibles en esta tienda.
        Explora su catálogo y encuentra opciones que se adapten a tu estilo.
      </Text>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={22}
            color={colors.secondary}
          />
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoTitle}>Ubicación</Text>
            <Text style={styles.infoDescription}>
              Próximamente disponible
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="time-outline"
            size={22}
            color={colors.secondary}
          />
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoTitle}>Horario</Text>
            <Text style={styles.infoDescription}>
              Próximamente disponible
            </Text>
          </View>
        </View>
      </View>

      <Pressable
        style={styles.productsButton}
        onPress={() =>
        navigation.navigate("StoreProducts", {
            storeName: storeName,
        })
        }
      >
        <Text style={styles.productsButtonText}>
          Ver productos de la tienda
        </Text>
        <Ionicons name="arrow-forward" size={19} color={colors.white} />
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 22,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  backButton: {
    padding: 6,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
  },
  storeIcon: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#F0EDF8",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 18,
  },
  storeName: {
    fontSize: 25,
    fontWeight: "bold",
    color: colors.primary,
    textAlign: "center",
  },
  category: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 7,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    gap: 6,
  },
  ratingText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: "#E8E4EF",
    marginVertical: 25,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 17,
    marginTop: 24,
    gap: 20,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary,
  },
  infoDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  productsButton: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 25,
    marginBottom: 30,
  },
  productsButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "bold",
  },
});
