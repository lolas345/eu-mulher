import {
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";

type IconeNome = keyof typeof Ionicons.glyphMap;

type Contato = {
  numero: string;
  titulo: string;
  descricao: string;
  icone: IconeNome;
};

const CONTATOS: Contato[] = [
  {
    numero: "180",
    titulo: "Central de Atendimento à Mulher",
    descricao:
      "Denúncia e orientação em casos de violência. Ligação gratuita, 24h.",
    icone: "call-outline",
  },
  {
    numero: "190",
    titulo: "Polícia Militar",
    descricao: "Emergências e situações de risco imediato.",
    icone: "shield-outline",
  },
  {
    numero: "192",
    titulo: "SAMU",
    descricao: "Atendimento médico de urgência e emergência.",
    icone: "medkit-outline",
  },
  {
    numero: "136",
    titulo: "Disque Saúde",
    descricao: "Informações sobre serviços e programas do SUS.",
    icone: "heart-outline",
  },
  {
    numero: "100",
    titulo: "Disque Direitos Humanos",
    descricao: "Denúncias de violações contra crianças e adolescentes.",
    icone: "people-outline",
  },
  {
    numero: "188",
    titulo: "CVV",
    descricao: "Apoio emocional e prevenção do suicídio, 24h.",
    icone: "chatbubble-ellipses-outline",
  },
];

const ORIENTACOES: { icone: IconeNome; titulo: string; texto: string }[] = [
  {
    icone: "business-outline",
    titulo: "Procure a UBS",
    texto:
      "A Unidade Básica de Saúde do seu bairro oferece consultas, exames, preventivo, vacinas e métodos contraceptivos de graça.",
  },
  {
    icone: "lock-closed-outline",
    titulo: "Atendimento sigiloso",
    texto:
      "Você tem direito a atendimento de saúde com sigilo. Não precisa ter medo de ser julgada.",
  },
  {
    icone: "chatbubbles-outline",
    titulo: "Converse com alguém de confiança",
    texto:
      "Mãe, professora, amiga ou outra pessoa próxima. Você não precisa passar por nada sozinha.",
  },
];

export default function Ajuda() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  function ligar(numero: string) {
    Linking.openURL(`tel:${numero}`).catch((error) =>
      console.error("Erro ao abrir discador:", error),
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.titulo}>Ajuda</Text>
        <Text style={styles.subtitulo}>
          Contatos e orientações para quando você precisar de apoio.
        </Text>

        {/* AVISO DE EMERGÊNCIA */}
        <LinearGradient
          colors={["#E2EBC3", "#C8DBA0"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.destaque}
        >
          <View style={styles.circuloGrande} pointerEvents="none" />
          <View style={styles.circuloPequeno} pointerEvents="none" />

          <View style={styles.tag}>
            <Text style={styles.tagTexto}>Emergência</Text>
          </View>

          <Text style={styles.destaqueTitulo}>Está em perigo agora?</Text>
          <Text style={styles.destaqueTexto}>
            Ligue para a Polícia Militar ou para a Central de Atendimento à
            Mulher. As ligações são gratuitas.
          </Text>

          <View style={styles.destaqueBotoes}>
            <TouchableOpacity
              style={styles.botaoLigar}
              activeOpacity={0.8}
              onPress={() => ligar("190")}
            >
              <Ionicons name="call" size={16} color="#FFFFFF" />
              <Text style={styles.botaoLigarTexto}>Ligar 190</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoLigar}
              activeOpacity={0.8}
              onPress={() => ligar("180")}
            >
              <Ionicons name="call" size={16} color="#FFFFFF" />
              <Text style={styles.botaoLigarTexto}>Ligar 180</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* NÚMEROS ÚTEIS */}
        <Text style={styles.secao}>Números úteis</Text>

        <View style={styles.grupo}>
          {CONTATOS.map((c, index) => (
            <TouchableOpacity
              key={c.numero}
              style={[
                styles.linhaContato,
                index < CONTATOS.length - 1 && styles.linhaBorda,
              ]}
              activeOpacity={0.6}
              onPress={() => ligar(c.numero)}
            >
              <View style={styles.iconeBolha}>
                <Ionicons name={c.icone} size={20} color="#3E5220" />
              </View>

              <View style={styles.contatoTexto}>
                <Text style={styles.contatoTitulo}>{c.titulo}</Text>
                <Text style={styles.contatoDescricao}>{c.descricao}</Text>
              </View>

              <View style={styles.numeroTag}>
                <Text style={styles.numeroTexto}>{c.numero}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* ORIENTAÇÕES */}
        <Text style={styles.secao}>Como buscar ajuda</Text>

        {ORIENTACOES.map((o) => (
          <View key={o.titulo} style={styles.cardOrientacao}>
            <View style={styles.iconeBolha}>
              <Ionicons name={o.icone} size={20} color="#3E5220" />
            </View>
            <View style={styles.contatoTexto}>
              <Text style={styles.contatoTitulo}>{o.titulo}</Text>
              <Text style={styles.contatoDescricao}>{o.texto}</Text>
            </View>
          </View>
        ))}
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
    paddingHorizontal: 25,
    paddingTop: 16,
    paddingBottom: 40,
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
    marginBottom: 20,
  },

  destaque: {
    borderRadius: 24,
    padding: 20,
    overflow: "hidden",
  },

  circuloGrande: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "rgba(255,255,255,0.35)",
  },

  circuloPequeno: {
    position: "absolute",
    top: -12,
    right: -12,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255,255,255,0.65)",
  },

  tag: {
    alignSelf: "flex-start",
    backgroundColor: "#F3F7E6",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    marginBottom: 12,
  },

  tagTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 11,
    color: "#3E5220",
  },

  destaqueTitulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
    lineHeight: 26,
    color: "#2F3E1A",
    marginBottom: 6,
  },

  destaqueTexto: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    lineHeight: 18,
    color: "#4F5F32",
    marginBottom: 16,
    maxWidth: "85%",
  },

  destaqueBotoes: {
    flexDirection: "row",
    gap: 10,
  },

  botaoLigar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#4F5F32",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  botaoLigarTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: "#FFFFFF",
  },

  secao: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
    color: "#844D26",
    marginTop: 26,
    marginBottom: 14,
  },

  grupo: {
    backgroundColor: "#FFFCF5",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2EBC3",
    paddingHorizontal: 14,
  },

  linhaContato: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 12,
  },

  linhaBorda: {
    borderBottomWidth: 1,
    borderBottomColor: "#E2EBC3",
  },

  iconeBolha: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EBF0D2",
    alignItems: "center",
    justifyContent: "center",
  },

  contatoTexto: {
    flex: 1,
  },

  contatoTitulo: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: "#2F3E1A",
  },

  contatoDescricao: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11.5,
    lineHeight: 17,
    color: "#4F5F32",
    marginTop: 2,
  },

  numeroTag: {
    backgroundColor: "#C8DBA0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  numeroTexto: {
    fontFamily: "Poppins_700Bold",
    fontSize: 13,
    color: "#2F3E1A",
  },

  cardOrientacao: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "#FFFCF5",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2EBC3",
    padding: 14,
    marginBottom: 10,
  },
});
