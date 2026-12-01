import React, { useState } from "react";
import {View, Text, TextInput, StyleSheet, Pressable, StatusBar, Alert} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const handleLogin = () => {
    if (!email.trim()) {
      Alert.alert("Campo pendiente", "Por favor, ingresa tu correo electrónico.");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Campo pendiente", "Por favor, ingresa tu contraseña.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert("Correo inválido", "Ingresa un correo electrónico válido.");
      return;
    }

    Alert.alert(
      "Inicio de sesión",
      "Acceso de demostración. Aún no se han verificado tus credenciales.",
      [
        {
          text: "Continuar",
          onPress: () => navigation.getParent()?.navigate("UserApp"),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color={colors.primary}
          />
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.logo}>lookly</Text>

          <View style={styles.storeTag}>
            <Ionicons name="storefront-outline" size={15} color={colors.secondary} />
            <Text style={styles.storeTagText}>ESPACIO PARA USUARIOS</Text>
          </View>

          <Text style={styles.title}>¡Qué bueno verte!</Text>

          <Text style={styles.subtitle}>
            Ingresa a tu cuenta y sigue descubriendo tu estilo.
          </Text>
        </View>

        <View style={styles.form}>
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
              placeholder="Ingresa tu contraseña"
              placeholderTextColor={colors.textSecondary}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={21}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>

          <Pressable
            style={styles.forgotButton}
            onPress={() => navigation.navigate("ForgotPassword")}
          >
            <Text style={styles.forgotText}>
              ¿Olvidaste tu contraseña?
            </Text>
          </Pressable>

          <Pressable style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>
              Iniciar sesión
            </Text>
            <Ionicons
              name="arrow-forward"
              size={19}
              color={colors.white}
            />
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            ¿Todavía no tienes una cuenta?
          </Text>

          <Pressable onPress={() => navigation.navigate("Register")}>
            <Text style={styles.registerText}>
              Crear cuenta
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flex: 1,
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
    marginTop: 35,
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
    fontSize: 29,
    fontWeight: "800",
    color: colors.primary,
    marginTop: 30,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
    marginTop: 9,
  },

  form: {
    marginTop: 38,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 9,
  },

  input: {
    height: 54,
    borderRadius: 13,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    fontSize: 14,
    color: colors.text,
    marginBottom: 23,
    borderWidth: 1,
    borderColor: "#EAE6F1",
  },

  passwordContainer: {
    height: 54,
    backgroundColor: colors.white,
    borderRadius: 13,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAE6F1",
  },

  passwordInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: 13,
  },

  forgotText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.secondary,
  },

  loginButton: {
    height: 55,
    backgroundColor: colors.secondary,
    borderRadius: 14,
    marginTop: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  loginButtonText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 15,
  },

  footer: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },

  footerText: {
    color: colors.textSecondary,
    fontSize: 12,
  },

  registerText: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: "700",
  },
});