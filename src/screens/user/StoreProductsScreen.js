
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";
import products from "../../data/products";

export default function StoreProductsScreen({ route, navigation }) {
  const { storeName } = route.params;

  const storeProducts = products.filter(
    (product) => product.store === storeName
  );

  const renderProduct = ({ item }) => (
    <Pressable
      style={styles.productCard}
      onPress={() =>
        navigation.navigate("ProductDetail", { product: item })
      }
    >
      <View style={styles.productImage}>
        <Ionicons
          name={item.icon}
          size={42}
          color={colors.secondary}
        />
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>

        <Text
          style={[
            styles.availability,
            {
              color: item.available
                ? colors.success
                : colors.unavailable,
            },
          ]}
        >
          {item.available ? "Disponible" : "Agotado"}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </Pressable>

        <Text style={styles.headerTitle}>Productos de la tienda</Text>
      </View>

      <Text style={styles.storeName}>{storeName}</Text>

      <Text style={styles.resultCount}>
        {storeProducts.length} productos encontrados
      </Text>

      <FlatList
        data={storeProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>
            Esta tienda todavía no tiene productos registrados.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
  },
  storeName: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
  },
  resultCount: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
    marginBottom: 20,
  },
  list: {
    paddingBottom: 25,
  },
  row: {
    justifyContent: "space-between",
  },
  productCard: {
    width: "48%",
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 10,
    marginBottom: 15,
  },
  productImage: {
    height: 125,
    backgroundColor: "#F0EDF8",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  productInfo: {
    paddingHorizontal: 3,
  },
  productName: {
    fontSize: 13,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.secondary,
    marginBottom: 5,
  },
  availability: {
    fontSize: 11,
    fontWeight: "600",
  },
  emptyMessage: {
    textAlign: "center",
    color: colors.textSecondary,
    marginTop: 30,
  },
});
