
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../constants/colors";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");

  const handleRecovery = () => {
    if (!email.trim()) {
      Alert.alert(
        "Campo pendiente",
        "Por favor, ingresa tu correo electrónico."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert(
        "Correo inválido",
        "Ingresa un correo electrónico válido."
      );
      return;
    }

    Alert.alert(
      "Solicitud registrada",
      "Hemos registrado tu solicitud de recuperación. El envío de correos estará disponible cuando conectemos el sistema de autenticación.",
      [
        {
          text: "Entendido",
          onPress: () => navigation.goBack(),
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
          <View style={styles.iconContainer}>
            <Ionicons
              name="lock-open-outline"
              size={30}
              color={colors.secondary}
            />
          </View>

          <Text style={styles.title}>¿Olvidaste tu contraseña?</Text>

          <Text style={styles.subtitle}>
            No te preocupes. Ingresa el correo electrónico asociado a tu
            cuenta para iniciar el proceso de recuperación.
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
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />

          <Pressable
            style={styles.recoveryButton}
            onPress={handleRecovery}
          >
            <Text style={styles.recoveryButtonText}>
              Continuar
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
            ¿Recordaste tu contraseña?
          </Text>

          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.loginText}>Iniciar sesión</Text>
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
    marginTop: 65,
  },

  iconContainer: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: "#EEE9FC",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.primary,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
    marginTop: 12,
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
    borderWidth: 1,
    borderColor: "#EAE6F1",
  },

  recoveryButton: {
    height: 55,
    backgroundColor: colors.secondary,
    borderRadius: 14,
    marginTop: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  recoveryButtonText: {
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

  loginText: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: "700",
  },
});
