
import React from "react";
import {View, Text, StyleSheet, ScrollView, Pressable, Alert,} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";
import { useUser } from "../../context/UserContext";

export default function ProfileScreen({ navigation }) {
  const { user } = useUser();

  const handleLogout = () => {
  Alert.alert(
    "Cerrar sesión",
    "¿Estás seguro de que deseas cerrar tu sesión?",
    [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Cerrar sesión",
        style: "destructive",
        onPress: () => {
          navigation.getParent()?.reset({
            index: 0,
            routes: [{ name: "Auth" }],
          });
        },
      },
    ]
  );
};

  const menuOptions = [
    {
      id: "edit",
      title: "Editar perfil",
      subtitle: "Actualiza tu información personal",
      icon: "person-outline",
      action: () => navigation.navigate("EditProfile"),
    },
    {
      id: "history",
      title: "Historial de consultas",
      subtitle: "Revisa tus búsquedas anteriores",
      icon: "time-outline",
      action: () => navigation.navigate("History"),
    },
    {
      id: "favorites",
      title: "Mis favoritos",
      subtitle: "Encuentra tus prendas guardadas",
      icon: "heart-outline",
      action: () => navigation.navigate("Favoritos"),
    },
    {
      id: "settings",
      title: "Configuración",
      subtitle: "Preferencias de tu cuenta",
      icon: "settings-outline",
      action: () => navigation.navigate("Settings"),
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Mi perfil</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons
            name="person"
            size={42}
            color={colors.secondary}
          />
        </View>

        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>

        <Pressable
        style={styles.editButton}
        onPress={() => navigation.navigate("EditProfile")}
        >
          <Ionicons
            name="create-outline"
            size={17}
            color={colors.white}
          />
          <Text style={styles.editButtonText}>Editar perfil</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Mi cuenta</Text>

      <View style={styles.menuContainer}>
        {menuOptions.map((option) => (
          <Pressable
            key={option.id}
            style={styles.menuItem}
            onPress={option.action || (() =>
              alert("Esta función estará disponible próximamente.")
            )}
          >
            <View style={styles.menuIcon}>
              <Ionicons
                name={option.icon}
                size={22}
                color={colors.secondary}
              />
            </View>

            <View style={styles.menuText}>
              <Text style={styles.menuTitle}>{option.title}</Text>
              <Text style={styles.menuSubtitle}>
                {option.subtitle}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textSecondary}
            />
          </Pressable>
        ))}
      </View>

      <Pressable
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Ionicons
          name="log-out-outline"
          size={21}
          color={colors.error}
        />
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </Pressable>

      <Text style={styles.version}>LOOKLY · Tu estilo, tu búsqueda, tu descubrimiento.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 22,
    paddingBottom: 35,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 18,
    alignItems: "center",
    padding: 24,
    marginBottom: 30,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#F0EDF8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.primary,
  },
  email: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 5,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.secondary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 7,
    marginTop: 17,
  },
  editButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 14,
  },
  menuContainer: {
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EDF5",
  },
  menuIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#F0EDF8",
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: {
    flex: 1,
    marginLeft: 12,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary,
  },
  menuSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 25,
    padding: 15,
    backgroundColor: colors.white,
    borderRadius: 12,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.error,
  },
  version: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 25,
  },
});
