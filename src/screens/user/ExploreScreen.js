import React, { useState } from "react";
import {View, Text, StyleSheet, ScrollView, TextInput, Pressable,} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";
import { useFavorites } from "../../context/FavoritesContext";
import catalogProducts from "../../data/products";
import { useHistory } from "../../context/HistoryContext";

const categories = [
  "Todas",
  "Camisetas",
  "Pantalones",
  "Chaquetas",
  "Calzado",
  "Accesorios",
];

const products = catalogProducts;

export default function ExploreScreen({navigation}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const { toggleFavorite, isFavorite } = useFavorites();
  const { addSearch } = useHistory();

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "Todas" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Explorar</Text>

      <Text style={styles.subtitle}>
        Encuentra prendas que van contigo.
      </Text>

      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={21}
          color={colors.textSecondary}
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Buscar prendas..."
          placeholderTextColor={colors.textSecondary}
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={() => {
            const query = search.trim();

            if (query) {
              addSearch({ type: "text", query });
            }
          }}
        />

        {search.length > 0 && (
          <Pressable onPress={() => setSearch("")}>
            <Ionicons
              name="close-circle"
              size={20}
              color={colors.textSecondary}
            />
          </Pressable>
        )}
      </View>

      <Text style={styles.sectionTitle}>Categorías</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
      >
        {categories.map((category) => (
          <Pressable
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category &&
                styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category &&
                  styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.productsHeader}>
        <Text style={styles.sectionTitle}>Todas las prendas</Text>

        <Text style={styles.resultsText}>
          {filteredProducts.length} resultados
        </Text>
      </View>

      {filteredProducts.length > 0 ? (
        <View style={styles.productsGrid}>
          {filteredProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <Pressable
                onPress={() =>
                    navigation.navigate("ProductDetail", {
                    product: product,
                    })
                }
                >
                <View style={styles.productImage}>
                    <Ionicons
                    name={product.icon}
                    size={45}
                    color={colors.secondary}
                    />
                </View>

                <Text style={styles.productName}>
                    {product.name}
                </Text>

                <Text style={styles.productPrice}>
                    {product.price}
                </Text>

                <Text style={styles.storeName}>
                    {product.store}
                </Text>
                </Pressable>

                <Pressable
                style={styles.favoriteButton}
                onPress={() => toggleFavorite(product)}
                >
                <Ionicons
                    name={
                    isFavorite(product.id)
                        ? "heart"
                        : "heart-outline"
                    }
                    size={20}
                    color={
                    isFavorite(product.id)
                        ? colors.accent
                        : colors.primary
                    }
                />
                </Pressable>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="search-outline"
            size={45}
            color={colors.secondary}
          />

          <Text style={styles.emptyTitle}>
            No encontramos prendas
          </Text>

          <Text style={styles.emptyText}>
            Intenta con otro nombre o categoría.
          </Text>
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
    marginBottom: 22,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    marginBottom: 25,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
  },
  categoriesScroll: {
    marginTop: 13,
    marginBottom: 25,
  },
  categoryButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    backgroundColor: colors.white,
    borderRadius: 20,
    marginRight: 9,
  },
  categoryButtonActive: {
    backgroundColor: colors.secondary,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
  },
  categoryTextActive: {
    color: colors.white,
  },
  productsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  resultsText: {
    fontSize: 12,
    color: colors.textSecondary,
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
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 55,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 15,
  },
  emptyText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 7,
    textAlign: "center",
  },
});