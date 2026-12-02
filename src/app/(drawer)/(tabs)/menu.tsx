import { useEffect, useState } from "react";

import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DrawerActions } from "@react-navigation/native";
import { router, useNavigation } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";

import CardCiclo from "../../../components/CardCiclo";
import CarrosselConteudos from "../../../components/CarrosselConteudos";

export default function Inicio() {
  const navigation = useNavigation();
  const [userName, setUserName] = useState<string>("");

  // Controla se o aviso do sininho está ativo (true = tem notificação, false = já foi lida)
  const [temNotificacao, setTemNotificacao] = useState<boolean>(true);

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  useEffect(() => {
    async function carregarUsuario() {
      try {
        const dadosSalvos = await AsyncStorage.getItem("@projeto:usuario");

        if (dadosSalvos) {
          const usuario = JSON.parse(dadosSalvos);
          const primeiroNome = usuario.name.trim().split(" ")[0];
          setUserName(primeiroNome);
        }
      } catch (error) {
        console.error("Erro ao carregar usuário:", error);
      }
    }

    carregarUsuario();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  // Função ao clicar no sininho: zera a notificação e vai para a tela de lembretes
  const handleAbrirLembretes = () => {
    setTemNotificacao(false); // Remove o "1" do sininho imediatamente porque ela já viu
    router.push("/lembretes");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topIcons}>
          <TouchableOpacity
            style={styles.botaoMenu}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Ionicons name="menu" size={30} color="#844D26" />
          </TouchableOpacity>

          <View style={styles.iconesDireita}>
            {/* BOTÃO DO SINO */}
            <TouchableOpacity
              style={styles.botaoSino}
              onPress={handleAbrirLembretes}
            >
              <Ionicons
                name="notifications-outline"
                size={25}
                color="#844D26"
              />
              {/* Só exibe a bolinha vermelha se `temNotificacao` for true */}
              {temNotificacao && (
                <View style={styles.badgeNotificacao}>
                  <Text style={styles.badgeTexto}>1</Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoPerfil}
              onPress={() => router.push("/perfil")}
            >
              <Ionicons
                name="person-circle-outline"
                size={36}
                color="#844D26"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.cabecalho}>
          <Text style={styles.titulo}>
            {userName ? `Olá, ${userName}!` : "Olá!"}
          </Text>

          <Text style={styles.subtitulo}>
            Um espaço de informação, cuidado e conhecimento sobre a saúde
            feminina.
          </Text>
        </View>

        <CardCiclo />
        <CarrosselConteudos />

        <View style={styles.rodape}>
          <View style={styles.rodapeLinha}>
            <Ionicons
              name="information-circle-outline"
              size={18}
              color="#64a03d"
            />
            <Text style={styles.rodapeTexto}>
              O aplicativo <Text style={styles.rodapeDestaque}>Eu Mulher</Text>{" "}
              foi idealizado e desenvolvido pelas alunas do curso técnico de
              Desenvolvimento de Sistemas do SESI SENAI de Pederneiras – SP, com
              o propósito de auxiliar de perto as mulheres da comunidade,
              promovendo acesso fácil à informação, prevenção e autocuidado
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FEE9BC",
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 8,
    paddingBottom: 40,
  },

  topIcons: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  botaoMenu: {
    padding: 4,
  },

  iconesDireita: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  botaoSino: {
    padding: 4,
    position: "relative",
  },

  badgeNotificacao: {
    position: "absolute",
    top: 2,
    right: 2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#D9534F",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: "#FEE9BC",
  },

  badgeTexto: {
    fontFamily: "Poppins_700Bold",
    fontSize: 9,
    color: "#FFFFFF",
    textAlign: "center",
  },

  botaoPerfil: {
    padding: 2,
  },

  cabecalho: {
    marginBottom: 22,
  },

  titulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 26,
    color: "#844D26",
  },

  subtitulo: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: "#AA7103",
    marginTop: 6,
    lineHeight: 21,
  },

  rodape: {
    marginTop: 26,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(132, 77, 38, 0.15)",
    gap: 10,
  },

  rodapeLinha: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },

  rodapeTexto: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
    fontSize: 11.5,
    lineHeight: 18,
    color: "#844D26",
  },

  rodapeDestaque: {
    fontFamily: "Poppins_600SemiBold",
    color: "#844D26",
  },
});
