
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  StatusBar,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";

export default function StoreRegisterScreen({ navigation }) {
  const [storeName, setStoreName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = () => {
    if (!storeName.trim()) {
      Alert.alert("Campo pendiente", "Ingresa el nombre de tu tienda.");
      return;
    }

    if (!ownerName.trim()) {
      Alert.alert("Campo pendiente", "Ingresa el nombre del responsable.");
      return;
    }

    if (!email.trim()) {
      Alert.alert("Campo pendiente", "Ingresa el correo electrónico comercial.");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Campo pendiente", "Ingresa una contraseña.");
      return;
    }

    if (!confirmPassword.trim()) {
      Alert.alert("Campo pendiente", "Confirma tu contraseña.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert("Correo inválido", "Ingresa un correo electrónico válido.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Contraseña débil",
        "La contraseña debe tener al menos 8 caracteres."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Contraseñas diferentes",
        "Las contraseñas ingresadas no coinciden."
      );
      return;
    }

    Alert.alert(
      "Formulario validado",
      "El registro comercial está listo. Más adelante conectaremos esta pantalla con el backend."
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={23} color={colors.primary} />
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.logo}>
            lookly<Text style={styles.symbol}> ✳</Text>
          </Text>

          <View style={styles.storeTag}>
            <Ionicons
              name="storefront-outline"
              size={15}
              color={colors.secondary}
            />
            <Text style={styles.storeTagText}>REGISTRO COMERCIAL</Text>
          </View>

          <Text style={styles.title}>Registra tu tienda</Text>

          <Text style={styles.subtitle}>
            Haz parte de LOOKLY y permite que más personas descubran tus productos.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Nombre de la tienda</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. Moda Urbana"
            placeholderTextColor={colors.textSecondary}
            value={storeName}
            onChangeText={setStoreName}
          />

          <Text style={styles.label}>Nombre del responsable</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre completo"
            placeholderTextColor={colors.textSecondary}
            value={ownerName}
            onChangeText={setOwnerName}
            autoCapitalize="words"
          />

          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            placeholder="tienda@correo.com"
            placeholderTextColor={colors.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Contraseña</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Mínimo 8 caracteres"
              placeholderTextColor={colors.textSecondary}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={21}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>

          <Text style={styles.label}>Confirmar contraseña</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Repite tu contraseña"
              placeholderTextColor={colors.textSecondary}
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <Pressable
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <Ionicons
                name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                size={21}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>

          <Pressable
            style={styles.registerButton}
            onPress={handleRegister}
          >
            <Text style={styles.registerButtonText}>Registrar mi tienda</Text>
            <Ionicons
              name="arrow-forward"
              size={19}
              color={colors.white}
            />
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>¿Tu tienda ya tiene una cuenta?</Text>

          <Pressable onPress={() => navigation.navigate("StoreAccess")}>
            <Text style={styles.loginText}>Iniciar sesión</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 12,
    paddingBottom: 30,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    marginTop: 27,
  },

  logo: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.primary,
    letterSpacing: -1,
  },

  symbol: {
    color: colors.secondary,
  },

  storeTag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#EEE9FC",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
    marginTop: 20,
    gap: 6,
  },

  storeTagText: {
    color: colors.secondary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.primary,
    marginTop: 20,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 21,
    marginTop: 8,
  },

  form: {
    marginTop: 27,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 9,
  },

  input: {
    height: 53,
    borderRadius: 13,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    fontSize: 14,
    color: colors.text,
    marginBottom: 19,
    borderWidth: 1,
    borderColor: "#EAE6F1",
  },

  passwordContainer: {
    height: 53,
    backgroundColor: colors.white,
    borderRadius: 13,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAE6F1",
    marginBottom: 19,
  },

  passwordInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },

  registerButton: {
    height: 55,
    backgroundColor: colors.secondary,
    borderRadius: 14,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  registerButtonText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 15,
  },

  footer: {
    marginTop: 28,
    alignItems: "center",
    gap: 8,
  },

  footerText: {
    color: colors.textSecondary,
    fontSize: 12,
  },

  loginText: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "700",
  },
});
