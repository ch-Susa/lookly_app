import React from "react";
import {View, Text, StyleSheet, ScrollView, Pressable, Alert,} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";
import { useHistory } from "../../context/HistoryContext";

export default function HistoryScreen() {
  const { history, clearHistory } = useHistory();

  const handleClearHistory = () => {
    Alert.alert(
      "Limpiar historial",
      "¿Estás seguro de que deseas eliminar todas tus búsquedas?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: clearHistory,
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Historial</Text>

        {history.length > 0 && (
          <Pressable onPress={handleClearHistory}>
            <Text style={styles.clearText}>Limpiar</Text>
          </Pressable>
        )}
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="time-outline"
            size={55}
            color={colors.textSecondary}
          />
          <Text style={styles.emptyTitle}>
            Tu historial está vacío
          </Text>
          <Text style={styles.emptyDescription}>
            Aquí aparecerán las búsquedas que realices en LOOKLY.
          </Text>
        </View>
      ) : (
        history.map((item) => (
          <View key={item.id} style={styles.historyItem}>
            <View style={styles.iconContainer}>
              <Ionicons
                name="search-outline"
                size={20}
                color={colors.secondary}
              />
            </View>

            <View style={styles.itemInfo}>
              <Text style={styles.query}>{item.query}</Text>
              <Text style={styles.date}>
                {new Date(item.date).toLocaleString("es-CO")}
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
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
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: colors.text,
  },
  clearText: {
    color: colors.error,
    fontSize: 14,
    fontWeight: "600",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
    paddingHorizontal: 25,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.text,
    marginTop: 18,
  },
  emptyDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#F0EDFC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  query: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  date: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 5,
  },
});