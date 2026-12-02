import { useCallback, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";

interface Usuario {
  name: string;
  email: string;
}

const STORAGE_KEY = "@projeto:usuario";

function obterIniciais(nome: string) {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "EM";
  if (partes.length === 1) return partes[0][0].toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

export default function Perfil() {
  const [usuario, setUsuario] = useState<Usuario>({ name: "", email: "" });
  const [editando, setEditando] = useState(false);
  const [nomeEdit, setNomeEdit] = useState("");
  const [emailEdit, setEmailEdit] = useState("");

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      async function carregarUsuario() {
        try {
          const dados = await AsyncStorage.getItem(STORAGE_KEY);
          if (dados && ativo) {
            setUsuario(JSON.parse(dados));
          }
        } catch (error) {
          console.error("Erro ao carregar perfil:", error);
        }
      }

      carregarUsuario();
      return () => {
        ativo = false;
      };
    }, []),
  );

  function voltar() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate("/(drawer)/(tabs)/menu");
    }
  }

  function iniciarEdicao() {
    setNomeEdit(usuario.name);
    setEmailEdit(usuario.email);
    setEditando(true);
  }

  async function salvar() {
    const nome = nomeEdit.trim();
    const email = emailEdit.trim();

    if (!nome) {
      Alert.alert("Ops", "Informe seu nome.");
      return;
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      Alert.alert("Ops", "Digite um e-mail válido.");
      return;
    }

    try {
      const novo = { ...usuario, name: nome, email };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novo));
      setUsuario(novo);
      setEditando(false);
    } catch (error) {
      console.error("Erro ao salvar perfil:", error);
      Alert.alert("Erro", "Não foi possível salvar. Tente novamente.");
    }
  }

  function sair() {
    Alert.alert("Sair da conta", "Tem certeza que deseja sair?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem(STORAGE_KEY);
          router.replace("/signin");
        },
      },
    ]);
  }

  if (!fontsLoaded) return null;

  const primeiroNome = usuario.name
    ? usuario.name.trim().split(" ")[0]
    : "Usuária";

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* CABEÇALHO */}
          <View style={styles.header}>
            <TouchableOpacity onPress={voltar} hitSlop={10}>
              <Ionicons name="arrow-back" size={27} color="#844D26" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Meu perfil</Text>

            <View style={{ width: 27 }} />
          </View>

          {/* APRESENTAÇÃO */}
          <View style={styles.apresentacao}>
            <View style={styles.avatar}>
              <Text style={styles.avatarTexto}>
                {obterIniciais(usuario.name)}
              </Text>
            </View>

            <Text style={styles.nome}>Olá, {primeiroNome}!</Text>
            <Text style={styles.subtitulo}>Bem-vinda ♡</Text>
          </View>

          {/* INFORMAÇÕES DA CONTA */}
          <View style={styles.card}>
            <View style={styles.cardCabecalho}>
              <Text style={styles.cardTituloSemMargem}>
                Informações da conta
              </Text>

              {!editando && (
                <TouchableOpacity
                  style={styles.botaoEditar}
                  onPress={iniciarEdicao}
                >
                  <Ionicons name="create-outline" size={16} color="#E9735E" />
                  <Text style={styles.botaoEditarTexto}>Editar</Text>
                </TouchableOpacity>
              )}
            </View>

            {editando ? (
              <View>
                <Text style={styles.label}>Nome completo</Text>
                <TextInput
                  style={styles.input}
                  value={nomeEdit}
                  onChangeText={setNomeEdit}
                  placeholder="Seu nome"
                  placeholderTextColor="#AA8B65"
                  autoCapitalize="words"
                />

                <Text style={[styles.label, { marginTop: 14 }]}>E-mail</Text>
                <TextInput
                  style={styles.input}
                  value={emailEdit}
                  onChangeText={setEmailEdit}
                  placeholder="seu@email.com"
                  placeholderTextColor="#AA8B65"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <View style={styles.botoesEdicao}>
                  <TouchableOpacity
                    style={[styles.botao, styles.botaoSecundario]}
                    onPress={() => setEditando(false)}
                  >
                    <Text style={styles.botaoSecundarioTexto}>Cancelar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.botao, styles.botaoPrimario]}
                    onPress={salvar}
                  >
                    <Text style={styles.botaoPrimarioTexto}>Salvar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <>
                <View style={styles.informacao}>
                  <View style={styles.iconeCirculo}>
                    <Ionicons name="person-outline" size={20} color="#E9735E" />
                  </View>
                  <View style={styles.informacaoTexto}>
                    <Text style={styles.label}>Nome completo</Text>
                    <Text style={styles.valor}>
                      {usuario.name || "Não informado"}
                    </Text>
                  </View>
                </View>

                <View style={styles.divisor} />

                <View style={styles.informacao}>
                  <View style={styles.iconeCirculo}>
                    <Ionicons name="mail-outline" size={20} color="#E9735E" />
                  </View>
                  <View style={styles.informacaoTexto}>
                    <Text style={styles.label}>E-mail</Text>
                    <Text style={styles.valor}>
                      {usuario.email || "Não informado"}
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>

          {/* MINHA CONTA */}
          <View style={styles.card}>
            <Text style={styles.cardTitulo}>Minha conta</Text>

            <TouchableOpacity
              style={styles.opcao}
              onPress={() => router.navigate("/calendario")}
            >
              <View style={styles.iconeCirculo}>
                <Ionicons name="calendar-outline" size={20} color="#E9735E" />
              </View>
              <Text style={styles.opcaoTexto}>Meu ciclo</Text>
              <Ionicons name="chevron-forward" size={20} color="#AA8B65" />
            </TouchableOpacity>

            <View style={styles.divisor} />

            <TouchableOpacity
              style={styles.opcao}
              onPress={() =>
                Alert.alert(
                  "Privacidade e segurança",
                  "Seus dados ficam salvos apenas neste dispositivo.",
                )
              }
            >
              <View style={styles.iconeCirculo}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={20}
                  color="#E9735E"
                />
              </View>
              <Text style={styles.opcaoTexto}>Privacidade e segurança</Text>
              <Ionicons name="chevron-forward" size={20} color="#AA8B65" />
            </TouchableOpacity>

            <View style={styles.divisor} />

            <TouchableOpacity
              style={styles.opcao}
              onPress={() => router.navigate("/sobre")}
            >
              <View style={styles.iconeCirculo}>
                <Ionicons
                  name="information-circle-outline"
                  size={20}
                  color="#E9735E"
                />
              </View>
              <Text style={styles.opcaoTexto}>Sobre o EuMulher</Text>
              <Ionicons name="chevron-forward" size={20} color="#AA8B65" />
            </TouchableOpacity>
          </View>

          {/* SAIR */}
          <TouchableOpacity style={styles.botaoSair} onPress={sair}>
            <Ionicons name="log-out-outline" size={20} color="#E9735E" />
            <Text style={styles.botaoSairTexto}>Sair da conta</Text>
          </TouchableOpacity>

          {/* RODAPÉ */}
          <View style={styles.footer}>
            <Text style={styles.footerTexto}>EuMulher</Text>
            <Text style={styles.footerSubtexto}>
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
    backgroundColor: "#FEE9BC",
  },

  container: {
    paddingHorizontal: 23,
    paddingTop: 10,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  headerTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 19,
    color: "#844D26",
  },

  apresentacao: {
    alignItems: "center",
    marginBottom: 28,
  },

  avatar: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: "#F5B2A1",
    borderWidth: 4,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    elevation: 3,
  },

  avatarTexto: {
    fontFamily: "Poppins_700Bold",
    fontSize: 28,
    color: "#844D26",
  },

  nome: {
    fontFamily: "Poppins_700Bold",
    fontSize: 23,
    color: "#844D26",
  },

  subtitulo: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: "#AA7103",
    marginTop: 3,
  },

  card: {
    backgroundColor: "#FFFCF5",
    borderRadius: 18,
    padding: 18,
    marginBottom: 17,
    elevation: 2,
  },

  cardCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
  },

  cardTitulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 15,
    color: "#844D26",
    marginBottom: 17,
  },

  cardTituloSemMargem: {
    fontFamily: "Poppins_700Bold",
    fontSize: 15,
    color: "#844D26",
  },

  botaoEditar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FDEDE9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  botaoEditarTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 11,
    color: "#E9735E",
  },

  iconeCirculo: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FDEDE9",
    alignItems: "center",
    justifyContent: "center",
  },

  informacao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    paddingVertical: 5,
  },

  informacaoTexto: {
    flex: 1,
  },

  label: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: "#AA8B65",
  },

  valor: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: "#844D26",
    marginTop: 2,
  },

  input: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: "#844D26",
    backgroundColor: "#FEF6E4",
    borderWidth: 1,
    borderColor: "#F2DEC2",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 5,
  },

  botoesEdicao: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },

  botao: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },

  botaoPrimario: {
    backgroundColor: "#E9735E",
  },

  botaoPrimarioTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: "#FFFFFF",
  },

  botaoSecundario: {
    backgroundColor: "#FEF6E4",
    borderWidth: 1,
    borderColor: "#F2DEC2",
  },

  botaoSecundarioTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: "#844D26",
  },

  divisor: {
    height: 1,
    backgroundColor: "#F2DEC2",
    marginVertical: 12,
  },

  opcao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 38,
  },

  opcaoTexto: {
    flex: 1,
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: "#844D26",
  },

  botaoSair: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E9735E",
    marginBottom: 10,
  },

  botaoSairTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: "#E9735E",
  },

  footer: {
    alignItems: "center",
    marginTop: 14,
  },

  footerTexto: {
    fontFamily: "Poppins_700Bold",
    fontSize: 15,
    color: "#844D26",
  },

  footerSubtexto: {
    fontFamily: "Poppins_400Regular",
    fontSize: 10,
    color: "#AA7103",
    marginTop: 4,
    textAlign: "center",
  },
});
