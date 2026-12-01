
import React, { useState } from "react";
import {View, Text, StyleSheet, TextInput, Pressable, ScrollView, Alert,} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";
import { useUser } from "../../context/UserContext";

export default function EditProfileScreen({ navigation }) {
  const { user, updateUser } = useUser();

  const [name, setName] = useState("Usuario LOOKLY");
  const [email, setEmail] = useState("usuario@email.com");
  const [phone, setPhone] = useState("");

  const saveProfile = () => {
    if (!name.trim() || !email.trim()) {
        Alert.alert(
        "Campos incompletos",
        "Completa tu nombre y correo electrónico."
        );
        return;
    }

    updateUser({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
    });

    Alert.alert(
        "Perfil actualizado",
        "Tus datos se actualizaron correctamente.",
        [{ text: "Aceptar", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Editar perfil</Text>
      </View>

      <View style={styles.avatar}>
        <Ionicons name="person" size={45} color={colors.secondary} />
      </View>

      <Text style={styles.label}>Nombre completo</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Escribe tu nombre"
        placeholderTextColor={colors.textSecondary}
      />

      <Text style={styles.label}>Correo electrónico</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Escribe tu correo"
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor={colors.textSecondary}
      />

      <Text style={styles.label}>Número de teléfono</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        placeholder="Escribe tu teléfono"
        keyboardType="phone-pad"
        placeholderTextColor={colors.textSecondary}
      />

      <Pressable style={styles.saveButton} onPress={saveProfile}>
        <Text style={styles.saveButtonText}>Guardar cambios</Text>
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
    gap: 15,
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.primary,
  },
  avatar: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: "#F0EDF8",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E8E4EF",
    borderRadius: 11,
    padding: 14,
    fontSize: 14,
    color: colors.text,
  },
  saveButton: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 35,
  },
  saveButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "bold",
  },
});
