import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { login } from "../services/api";

import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";

import { Button } from "../components/Button";
import { Input } from "../components/Input";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  async function handleSignIn() {
    const newErrors = {
      email: !email.trim() ? "Preencha o campo de e-mail." : "",
      password: !password.trim() ? "Preencha o campo de senha." : "",
    };

    setErrors(newErrors);

    if (newErrors.email || newErrors.password) {
      return;
    }

    try {
      const usuarioAutenticado = await login(email.trim().toLowerCase(), password);
      await AsyncStorage.setItem("@projeto:usuario", JSON.stringify(usuarioAutenticado));
      router.replace("/(drawer)/(tabs)/menu");
      return;

    } catch (error) {
      Alert.alert("Erro no login", error instanceof Error ? error.message : "Falha ao autenticar.");
    }
  }

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={require("../assets/images/logo.png")}
              style={styles.logoEu}
              resizeMode="contain"
            />
          </View>

          <View style={styles.container}>
            <View style={styles.header}>
              <Text style={styles.title}>Bem-vindo de volta!</Text>

              <Text style={styles.subtitle}>
                Entre na sua conta para continuar.
              </Text>
            </View>

            {/* Formulário */}
            <View style={styles.form}>
              <Text style={styles.label}>E-mail</Text>

              <Input
                style={[styles.borda, errors.email ? styles.inputErro : null]}
                placeholder="Digite seu e-mail"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);

                  if (text.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      email: "",
                    }));
                  }
                }}
              />

              {errors.email ? (
                <Text style={styles.mensagemErro}>{errors.email}</Text>
              ) : null}

              <Text style={styles.label}>Senha</Text>

              <Input
                style={[
                  styles.borda,
                  errors.password ? styles.inputErro : null,
                ]}
                placeholder="Digite sua senha"
                secureTextEntry
                value={password}
                onChangeText={(text) => {
                  setPassword(text);

                  if (text.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      password: "",
                    }));
                  }
                }}
              />

              {errors.password ? (
                <Text style={styles.mensagemErro}>{errors.password}</Text>
              ) : null}

              <Button
                style={styles.botaoEntar}
                label="Entrar"
                textColor="#FFFFFF"
                onPress={handleSignIn}
              />

              <Button label="Criar conta" onPress={() => router.push("/")} />
            </View>

            <Text style={styles.footerText}>
              Ainda não tem uma conta?{" "}
              <Link href="/" style={styles.footerLink}>
                Cadastre-se
              </Link>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FEE9BC",
  },

  flex: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
  },

  logoContainer: {
    alignItems: "center",
    transform: [{ translateY: 30 }],
  },

  logoEu: {
    width: 200,
    height: 180,
    alignSelf: "center",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 40,
  },

  header: {
    marginBottom: 30,
  },

  title: {
    fontFamily: "Poppins_700Bold",
    fontSize: 27,
    color: "#844d26",
    marginBottom: 8,
    textAlign: "center",
  },

  subtitle: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: "#aa7103",
    textAlign: "center",
  },

  form: {
    gap: 12,
  },

  label: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: "#844d26",
    marginTop: 8,
  },

  footerText: {
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
    marginTop: 30,
    fontSize: 13,
    color: "#aa7103",
  },

  footerLink: {
    fontFamily: "Poppins_700Bold",
    color: "#844d26",
  },

  borda: {
    borderColor: "#e0a261",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  inputErro: {
    borderColor: "#E53935",
    borderWidth: 1.5,
  },

  mensagemErro: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: "#E53935",
    marginTop: -8,
    marginBottom: 4,
  },

  botaoEntar: {
    width: "100%",
    height: 55,
    backgroundColor: "#E9735E",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0,
    marginTop: 20,
  },
});
