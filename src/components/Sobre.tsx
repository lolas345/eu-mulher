import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";

const SECOES = [
  {
    cor: "#E9735E",
    titulo: "Por que existe",
    texto:
      'O projeto "Eu Mulher" nasce da necessidade de ampliar o acesso à informação sobre saúde sexual e reprodutiva entre adolescentes, especialmente em regiões onde ainda existem barreiras culturais e sociais que dificultam a comunicação sobre o tema.',
  },
  {
    cor: "#E9735E",
    titulo: "Nosso contexto",
    texto:
      "Diante de dados que apontam índices relevantes de gravidez na adolescência no município de Pedreiras, torna-se evidente a importância de iniciativas que promovam educação sexual, autocuidado e orientação adequada.",
  },
  {
    cor: "#E9735E",
    titulo: "O que propomos",
    texto:
      'O "Eu Mulher" propõe criar um ambiente digital seguro, acessível e acolhedor, voltado ao acompanhamento do desenvolvimento corporal e do ciclo menstrual, além da oferta de conteúdos educativos essenciais para apoiar jovens mulheres em sua jornada de autoconhecimento e bem-estar.',
  },
];

export default function Sobre() {
  const insets = useSafeAreaInsets();

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  function voltar() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <View style={styles.telaCompleta}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.conteudoScroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.cabecalho, { paddingTop: insets.top + 16 }]}>
          <TouchableOpacity
            style={styles.ladoCabecalho}
            onPress={voltar}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <Text style={styles.tituloProjeto}>Sobre o Projeto</Text>

          <View style={[styles.ladoCabecalho, styles.ladoDireito]}>
            <Ionicons name="heart-outline" size={24} color="#FFFFFF" />
          </View>
        </View>
        <View style={styles.areaCartao}>
          <View style={styles.cartao}>
            {SECOES.map((secao, index) => (
              <View key={secao.titulo}>
                {index > 0 && <View style={styles.divisor} />}

                <View style={styles.linhaTituloSecao}>
                  <Text style={[styles.tituloSecao, { color: secao.cor }]}>
                    {secao.titulo}
                  </Text>
                </View>

                <Text style={styles.textoSecao}>{secao.texto}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  telaCompleta: {
    flex: 1,
    backgroundColor: "#FEE9BC",
  },

  conteudoScroll: {
    paddingBottom: 130,
  },

  tituloProjeto: {
    fontFamily: "Poppins_700Bold",
    fontSize: 22,
    color: "#FFFFFF",
  },

  areaCartao: {
    padding: 20,
  },

  cartao: {
    backgroundColor: "#FFF8EC",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#F5C9BC",
    padding: 20,
  },

  divisor: {
    height: 1,
    backgroundColor: "#E8D5C4",
    marginVertical: 18,
  },

  linhaTituloSecao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  tituloSecao: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
  },

  textoSecao: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    lineHeight: 21,
    color: "#844d26",
  },

  rodape: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: "#FEE9BC",
  },
  cabecalho: {
    backgroundColor: "#E9735E",
    paddingHorizontal: 20,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  ladoCabecalho: {
    width: 40,
    justifyContent: "center",
  },

  ladoDireito: {
    alignItems: "flex-end",
  },
});
