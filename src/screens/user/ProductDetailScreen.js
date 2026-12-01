import React from "react";
import {View, Text, StyleSheet, ScrollView, Pressable, } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";
import { useFavorites } from "../../context/FavoritesContext";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={23} color={colors.primary} />
        </Pressable>

        <Text style={styles.headerTitle}>Detalle del producto</Text>

        <Pressable
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(product)}
        >
          <Ionicons
            name={isFavorite(product.id) ? "heart" : "heart-outline"}
            size={23}
            color={colors.accent}
          />
        </Pressable>
      </View>

      <View style={styles.imageContainer}>
        <Ionicons
          name={product.icon || "shirt-outline"}
          size={100}
          color={colors.secondary}
        />
      </View>

      <View style={styles.details}>
        <Text style={styles.category}>
          {product.category || "Moda"}
        </Text>

        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.price}>{product.price}</Text>

        <View style={styles.storeContainer}>
          <Ionicons
            name="storefront-outline"
            size={19}
            color={colors.secondary}
          />
          <Text style={styles.storeName}>{product.store}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Descripción</Text>

        <Text style={styles.description}>
        {product.description || "No hay una descripción disponible para esta prenda."}
        </Text>

        <Text style={styles.sectionTitle}>Disponibilidad</Text>

        <View style={styles.availability}>
        <View
            style={[
            styles.availabilityDot,
            {
                backgroundColor: product.available
                ? colors.success
                : colors.unavailable,
            },
            ]}
        />

        <Text
            style={[
            styles.availabilityText,
            {
                color: product.available
                ? colors.success
                : colors.unavailable,
            },
            ]}
        >
            {product.available ? "Disponible" : "Agotado"}
        </Text>
        </View>

        <Pressable
          style={styles.storeButton}
          onPress={() =>
            navigation.navigate("StoreDetail", {
                storeName: product.store,
            })
          }
        >
          <Ionicons
            name="storefront-outline"
            size={19}
            color={colors.white}
          />
          <Text style={styles.storeButtonText}>
            Ver tienda
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.primary,
  },
  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    height: 300,
    backgroundColor: "#F0EDF8",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 20,
    borderRadius: 18,
  },
  details: {
    padding: 22,
  },
  category: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.secondary,
    marginBottom: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
  },
  price: {
    fontSize: 23,
    fontWeight: "bold",
    color: colors.secondary,
    marginTop: 12,
  },
  storeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
  },
  storeName: {
    fontSize: 14,
    color: colors.text,
    marginLeft: 9,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#EAE6F1",
    marginVertical: 22,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 10,
    marginTop: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  availability: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  availabilityDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.success,
    marginRight: 8,
  },
  availabilityText: {
    fontSize: 14,
    color: colors.success,
    fontWeight: "600",
  },
  storeButton: {
    height: 52,
    backgroundColor: colors.secondary,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },
  storeButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "bold",
    marginLeft: 9,
  },
});