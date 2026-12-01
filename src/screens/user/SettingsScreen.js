import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Configuración</Text>

      <Text style={styles.sectionTitle}>Preferencias</Text>

      <View style={styles.card}>
        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color={colors.secondary}
            />
          </View>

          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>Notificaciones</Text>
            <Text style={styles.subtitle}>
              Recibe novedades de LOOKLY
            </Text>
          </View>

          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{
              false: "#D8D5E0",
              true: colors.secondary,
            }}
          />
        </View>

        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="moon-outline"
              size={22}
              color={colors.secondary}
            />
          </View>

          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>Tema</Text>
            <Text style={styles.subtitle}>
              Apariencia de la aplicación
            </Text>
          </View>

          <Text style={styles.value}>Claro</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Acerca de</Text>

      <View style={styles.card}>
        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color={colors.secondary}
            />
          </View>

          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>LOOKLY</Text>
            <Text style={styles.subtitle}>
              Tu estilo, tu búsqueda, tu descubrimiento.
            </Text>
          </View>
          <Text style={styles.value}>v1.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 22,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 12,
    marginTop: 10,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 15,
    marginBottom: 22,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EDF5",
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#F0EDF8",
    alignItems: "center",
    justifyContent: "center",
  },
  optionText: {
    flex: 1,
    marginLeft: 12,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary,
  },
  subtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },
  value: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});