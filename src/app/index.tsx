import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, router } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { register } from "../services/api";

import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";

import { Button } from "../components/Button";
import { Input } from "../components/Input";

export default function Cadastro() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  // VALIDAÇÃO DA SENHA
  function validarSenha(senha: string): string {
    if (senha.length < 8) {
      return "A senha precisa ter pelo menos 8 caracteres.";
    }

    if (!/[A-Z]/.test(senha)) {
      return "A senha precisa ter pelo menos uma letra maiúscula.";
    }

    if (!/[a-z]/.test(senha)) {
      return "A senha precisa ter pelo menos uma letra minúscula.";
    }

    if (!/[^A-Za-z0-9\s]/.test(senha)) {
      return "A senha precisa ter pelo menos um caractere especial.";
    }

    return "";
  }

  // VALIDAÇÃO E SALVAMENTO DO CADASTRO
  async function handleSignUp(): Promise<void> {
    const newErrors = {
      name: !name.trim() ? "Preencha seu nome completo." : "",

      email: !email.trim()
        ? "Preencha seu e-mail."
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ? "Digite um e-mail válido."
          : "",

      password: !password ? "Preencha sua senha." : validarSenha(password),

      confirmPassword: !confirmPassword.trim()
        ? "Confirme sua senha."
        : password !== confirmPassword
          ? "As senhas não coincidem."
          : "",
    };

    setErrors(newErrors);

    if (
      newErrors.name ||
      newErrors.email ||
      newErrors.password ||
      newErrors.confirmPassword
    ) {
      return;
    }

    try {
      await register(name.trim(), email.trim().toLowerCase(), password);

      const novoUsuario = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
      };

      await AsyncStorage.setItem(
        "@projeto:usuario",
        JSON.stringify(novoUsuario),
      );

      Alert.alert("Cadastro realizado!", "Sua conta foi criada com sucesso!", [
        {
          text: "Continuar",
          onPress: () => router.replace("/signin"),
        },
      ]);
    } catch (error) {
      const mensagemErro =
        error instanceof Error ? error.message.toLowerCase() : "";

      let mensagem = "Não foi possível criar sua conta. Tente novamente.";

      if (
        mensagemErro.includes("weak-password") ||
        mensagemErro.includes("password")
      ) {
        mensagem =
          "Sua senha não atende aos requisitos. Verifique as regras e tente novamente.";
      } else if (
        mensagemErro.includes("email-already-in-use") ||
        mensagemErro.includes("already exists")
      ) {
        mensagem = "Este e-mail já está cadastrado.";
      } else if (mensagemErro.includes("invalid-email")) {
        mensagem = "O e-mail informado é inválido.";
      } else if (
        mensagemErro.includes("network") ||
        mensagemErro.includes("fetch")
      ) {
        mensagem = "Erro de conexão. Verifique sua internet e tente novamente.";
      }

      Alert.alert("Erro no cadastro", mensagem);
    }
  }

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.select({
          ios: "padding",
          android: "height",
        })}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {/* Botão Conhecer o Projeto */}
            <Button
              style={styles.botaoConhecer}
              label="Conhecer o Projeto"
              textColor="#FFFFFF"
              onPress={() => router.push("/sobre")}
              activeOpacity={0.8}
            />

            {/* Logo */}
            <View style={styles.logo}>
              {/* Coloque sua logo aqui, se desejar */}
            </View>

            {/* Cabeçalho */}
            <View style={styles.header}>
              <Text style={styles.title}>Seja bem-vinda!</Text>

              <Text style={styles.subtitle}>
                Crie sua conta e faça parte de uma comunidade de informação,
                cuidado e acolhimento.
              </Text>
            </View>

            {/* Formulário */}
            <View style={styles.form}>
              {/* Nome */}
              <Input
                style={[styles.borda, errors.name ? styles.inputErro : null]}
                placeholder="Nome completo"
                placeholderTextColor="#844d26"
                value={name}
                onChangeText={(text) => {
                  setName(text);

                  if (text.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      name: "",
                    }));
                  }
                }}
              />

              {errors.name ? (
                <Text style={styles.mensagemErro}>{errors.name}</Text>
              ) : null}

              {/* E-mail */}
              <Input
                style={[styles.borda, errors.email ? styles.inputErro : null]}
                placeholder="E-mail"
                placeholderTextColor="#844d26"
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

              {/* Senha */}
              <Input
                style={[
                  styles.borda,
                  errors.password ? styles.inputErro : null,
                ]}
                placeholder="Senha"
                placeholderTextColor="#844d26"
                secureTextEntry
                value={password}
                onChangeText={(text) => {
                  setPassword(text);

                  setErrors((prev) => ({
                    ...prev,

                    password: !text ? "" : validarSenha(text),

                    confirmPassword:
                      confirmPassword && text !== confirmPassword
                        ? "As senhas não coincidem."
                        : "",
                  }));
                }}
              />

              {errors.password ? (
                <Text style={styles.mensagemErro}>{errors.password}</Text>
              ) : null}

              {/* Confirmar senha */}
              <Input
                style={[
                  styles.borda,
                  errors.confirmPassword ? styles.inputErro : null,
                ]}
                placeholder="Confirmar senha"
                placeholderTextColor="#844d26"
                secureTextEntry
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);

                  setErrors((prev) => ({
                    ...prev,

                    confirmPassword: !text.trim()
                      ? ""
                      : text !== password
                        ? "As senhas não coincidem."
                        : "",
                  }));
                }}
              />

              {errors.confirmPassword ? (
                <Text style={styles.mensagemErro}>
                  {errors.confirmPassword}
                </Text>
              ) : null}

              {/* Botão Criar */}
              <Button
                style={styles.botaoEntar}
                label="Criar"
                textColor="#FFFFFF"
                onPress={handleSignUp}
              />
            </View>

            {/* Rodapé */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Já tem uma conta?</Text>

              <Link href="/signin" style={styles.footerLink}>
                Entre aqui.
              </Link>
            </View>

            <Text style={styles.legenda}>
              Informação que acolhe. Cuidado que transforma.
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
    backgroundColor: "#e9735e",
  },

  scroll: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    padding: 28,
    backgroundColor: "#FEE9BC",
    justifyContent: "center",
  },

  botaoConhecer: {
    position: "absolute",
    top: 14,
    right: 14,
    width: "auto",
    minWidth: 0,
    minHeight: 0,
    height: 32,
    paddingHorizontal: 12,
    paddingVertical: 5,
    backgroundColor: "#e9735e",
    borderWidth: 0,
    borderRadius: 16,
    elevation: 0,
  },

  textoConhecer: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: "#FFFFFF",
  },

  logo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 45,
  },

  header: {
    marginBottom: 28,
  },

  title: {
    fontSize: 30,
    fontFamily: "Poppins_700Bold",
    color: "#844d26",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
    color: "#aa7103",
    lineHeight: 22,
    textAlign: "center",
    marginTop: 6,
  },

  form: {
    gap: 12,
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
    marginTop: 12,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    marginTop: 24,
  },

  footerText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: "#aa7103",
  },

  footerLink: {
    fontFamily: "Poppins_700Bold",
    fontSize: 13,
    color: "#844d26",
  },

  legenda: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: "#aa7103",
    textAlign: "center",
    marginTop: 16,
  },
});
