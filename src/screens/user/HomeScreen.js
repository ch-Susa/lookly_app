import React, { useState } from "react";
import {View, Text, StyleSheet, ScrollView, TextInput, Pressable,} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";

const featuredProducts = [
  {
    id: "1",
    name: "Camiseta básica oversize",
    price: "$45.000",
    store: "Urban Style",
    icon: "shirt-outline",
  },
  {
    id: "2",
    name: "Bolso casual",
    price: "$68.000",
    store: "Moda Nova",
    icon: "bag-outline",
  },
  {
    id: "3",
    name: "Chaqueta urbana",
    price: "$120.000",
    store: "Street Wear",
    icon: "shirt-outline",
  },
  {
    id: "4",
    name: "Tenis deportivos",
    price: "$95.000",
    store: "Active Shop",
    icon: "footsteps-outline",
  },
];

const recommendedStores = [
  {
    id: "1",
    name: "Urban Style",
    category: "Moda urbana",
    icon: "shirt-outline",
  },
  {
    id: "2",
    name: "Moda Nova",
    category: "Moda femenina",
    icon: "bag-outline",
  },
  {
    id: "3",
    name: "Street Wear",
    category: "Estilo casual",
    icon: "storefront-outline",
  },
];

export default function HomeScreen() {
   const [favorites, setFavorites] = useState([]); 

   const toggleFavorite = (productId) => {
    setFavorites((currentFavorites) => {
        if (currentFavorites.includes(productId)) {
        return currentFavorites.filter((id) => id !== productId);
        }

        return [...currentFavorites, productId];
    });
    };

    return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled={true}
    >
      {/* Encabezado */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>lookly</Text>
          <Text style={styles.subtitle}>
            Tu estilo, tu búsqueda, tu descubrimiento.
          </Text>
        </View>

        <Pressable style={styles.notificationButton}>
          <Ionicons
            name="notifications-outline"
            size={23}
            color={colors.primary}
          />
        </Pressable>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={21}
          color={colors.textSecondary}
        />

        <TextInput
          style={styles.searchInput}
          placeholder="¿Qué prenda estás buscando?"
          placeholderTextColor={colors.textSecondary}
        />
      </View>

      <Pressable style={styles.visualSearch}>
        <View style={styles.visualSearchIcon}>
          <Ionicons name="camera-outline" size={25} color={colors.white} />
        </View>

        <View style={styles.visualSearchText}>
          <Text style={styles.visualSearchTitle}>
            Busca con una imagen
          </Text>
          <Text style={styles.visualSearchDescription}>
            Encuentra prendas similares a tus fotos.
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.white}
        />
      </Pressable>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Explora categorías</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {["Camisetas", "Pantalones", "Vestidos", "Zapatos", "Accesorios"].map(
            (category) => (
              <Pressable key={category} style={styles.category}>
                <Text style={styles.categoryText}>{category}</Text>
              </Pressable>
            )
          )}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Prendas destacadas</Text>
          <Pressable>
            <Text style={styles.seeMore}>Ver todas</Text>
          </Pressable>
        </View>

        <View style={styles.productsGrid}>
        {featuredProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
            <View style={styles.productImage}>
                <Ionicons
                name={product.icon}
                size={42}
                color={colors.secondary}
                />

                <Pressable
                style={styles.favoriteButton}
                onPress={() => toggleFavorite(product.id)}
                >
                <Ionicons
                    name={
                    favorites.includes(product.id)
                        ? "heart"
                        : "heart-outline"
                    }
                    size={19}
                    color={
                    favorites.includes(product.id)
                        ? colors.accent
                        : colors.primary
                    }
                />
                </Pressable>
            </View>

            <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={2}>
                {product.name}
                </Text>

                <Text style={styles.productPrice}>
                {product.price}
                </Text>

                <Text style={styles.productStore}>
                {product.store}
                </Text>
            </View>
            </View>
        ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tiendas recomendadas</Text>
          <Pressable>
            <Text style={styles.seeMore}>Ver todas</Text>
          </Pressable>
        </View>

        <View style={styles.storesList}>
        {recommendedStores.map((store) => (
            <View key={store.id} style={styles.storeCard}>
            <View style={styles.storeIcon}>
                <Ionicons
                name={store.icon}
                size={25}
                color={colors.secondary}
                />
            </View>

            <View style={styles.storeInfo}>
                <Text style={styles.storeName}>{store.name}</Text>
                <Text style={styles.storeCategory}>{store.category}</Text>
            </View>

            <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.textSecondary}
            />
            </View>
        ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  scrollContent: {
    paddingBottom: 30,
  },

  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 29,
    fontWeight: "800",
    color: colors.primary,
    letterSpacing: -1,
  },

  subtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 3,
  },

  notificationButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },

  searchContainer: {
    marginHorizontal: 20,
    height: 52,
    borderRadius: 15,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: colors.text,
  },

  visualSearch: {
    marginHorizontal: 20,
    marginTop: 18,
    padding: 16,
    borderRadius: 17,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
  },

  visualSearchIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },

  visualSearchText: {
    flex: 1,
    marginLeft: 12,
  },

  visualSearchTitle: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "700",
  },

  visualSearchDescription: {
    color: "#D0CDDF",
    fontSize: 11,
    marginTop: 4,
  },

  section: {
    marginTop: 27,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.primary,
  },

  category: {
    backgroundColor: colors.white,
    paddingHorizontal: 17,
    paddingVertical: 11,
    borderRadius: 12,
    marginRight: 9,
    marginTop: 14,
  },

  categoryText: {
    fontSize: 12,
    color: colors.text,
    fontWeight: "500",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  seeMore: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: "600",
  },

  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },

  productCard: {
    width: "48%",
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 15,
  },
    
  productImage: {
    height: 165,
    backgroundColor: "#EEEAF8",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },

  productInfo: {
    padding: 11,
  },

  productName: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.text,
    minHeight: 34,
  },

  productPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
    marginTop: 5,
  },

  productStore: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },

  storesList: {
    gap: 12,
  },

  storeCard: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
  },

  storeIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: "#EEEAF8",
    alignItems: "center",
    justifyContent: "center",
  },

  storeInfo: {
    flex: 1,
    marginLeft: 12,
  },

  storeName: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },

  storeCategory: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
