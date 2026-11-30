import React from "react";
import {View, Text, StyleSheet, ScrollView, Pressable,} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";
import { useFavorites } from "../../context/FavoritesContext";

export default function FavoritesScreen() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Mis favoritos</Text>
      <Text style={styles.subtitle}>
        Guarda las prendas que más te gustan.
      </Text>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="heart-outline"
            size={55}
            color={colors.secondary}
          />

          <Text style={styles.emptyTitle}>
            Aún no tienes favoritos
          </Text>

          <Text style={styles.emptyText}>
            Explora las prendas y guarda las que llamen tu atención.
          </Text>
        </View>
      ) : (
        <View style={styles.productsGrid}>
          {favorites.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.productImage}>
                <Ionicons
                  name={product.icon}
                  size={45}
                  color={colors.secondary}
                />
              </View>

              <Pressable
                style={styles.favoriteButton}
                onPress={() => toggleFavorite(product)}
              >
                <Ionicons
                  name="heart"
                  size={20}
                  color={colors.accent}
                />
              </Pressable>

              <Text style={styles.productName}>
                {product.name}
              </Text>

              <Text style={styles.productPrice}>
                {product.price}
              </Text>

              <Text style={styles.storeName}>
                {product.store}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: colors.primary,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
    marginBottom: 25,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 65,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 18,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  productCard: {
    width: "48%",
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 12,
    marginBottom: 15,
    position: "relative",
  },
  productImage: {
    height: 125,
    backgroundColor: "#F0EDF8",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  favoriteButton: {
    position: "absolute",
    top: 18,
    right: 18,
    zIndex: 1,
    backgroundColor: colors.white,
    padding: 7,
    borderRadius: 20,
  },
  productName: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: colors.secondary,
  },
  storeName: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
});