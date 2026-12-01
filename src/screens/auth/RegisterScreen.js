import React, { useState } from "react";
import {View, Text, TextInput, StyleSheet, Pressable, StatusBar, ScrollView, Alert,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";
import { useUser } from "../../context/UserContext";

export default function RegisterScreen({ navigation }) {
  const { updateUser } = useUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleRegister = () => {
    if (!name.trim()) {
      Alert.alert("Campo pendiente", "Por favor, ingresa tu nombre completo.");
      return;
    }

    if (!email.trim()) {
      Alert.alert("Campo pendiente", "Por favor, ingresa tu correo electrónico.");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Campo pendiente", "Por favor, ingresa una contraseña.");
      return;
    }

    if (!confirmPassword.trim()) {
      Alert.alert("Campo pendiente", "Por favor, confirma tu contraseña.");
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

    if (!acceptedTerms) {
      Alert.alert(
        "Términos y condiciones",
        "Debes aceptar los términos y condiciones para continuar."
      );
      return;
    }

    updateUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: "",
    });

    Alert.alert(
      "¡Cuenta creada!",
      "Tu registro de demostración se ha completado correctamente.",
      [
        {
          text: "Continuar",
          onPress: () => {
            navigation.getParent()?.reset({
              index: 0,
              routes: [{ name: "UserApp" }],
            });
          },
        },
      ]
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
          <Text style={styles.logo}>lookly</Text>

          <View style={styles.storeTag}>
            <Ionicons name="storefront-outline" size={15} color={colors.secondary} />
            <Text style={styles.storeTagText}>ESPACIO PARA NUEVOS USUARIOS</Text>
          </View>

          <Text style={styles.title}>Crea tu cuenta</Text>

          <Text style={styles.subtitle}>
            Únete a LOOKLY y comienza a descubrir nuevas formas de expresar tu estilo.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Nombre completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu nombre"
            placeholderTextColor={colors.textSecondary}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />

          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            placeholder="ejemplo@correo.com"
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
            style={styles.termsContainer}
            onPress={() => setAcceptedTerms(!acceptedTerms)}
          >
            <View
              style={[
                styles.checkbox,
                acceptedTerms && styles.checkboxSelected,
              ]}
            >
              {acceptedTerms && (
                <Ionicons
                  name="checkmark"
                  size={15}
                  color={colors.white}
                />
              )}
            </View>

            <Text style={styles.termsText}>
              Acepto los términos y condiciones de LOOKLY.
            </Text>
          </Pressable>

          <Pressable
            style={styles.registerButton}
            onPress={handleRegister}
          >
            <Text style={styles.registerButtonText}>Crear cuenta</Text>
            <Ionicons
              name="arrow-forward"
              size={19}
              color={colors.white}
            />
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>¿Ya tienes una cuenta?</Text>

          <Pressable onPress={() => navigation.navigate("Login")}>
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
    paddingBottom: 25,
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

  storeTag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#EEE9FC",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
    marginTop: 24,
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
    marginTop: 23,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 21,
    marginTop: 8,
  },

  form: {
    marginTop: 28,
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
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },

  footerText: {
    color: colors.textSecondary,
    fontSize: 12,
  },

  loginText: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: "700",
  },

  termsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    gap: 10,
  },

  checkbox: {
    width: 21,
    height: 21,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.secondary,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
  },

  checkboxSelected: {
    backgroundColor: colors.secondary,
  },

  termsText: {
    flex: 1,
    fontSize: 12,
    color: colors.textSecondary,
  },
});