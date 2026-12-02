import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";

type Lembrete = {
  id: string;
  titulo: string;
  descricao: string;
  hora: string;
  icone: keyof typeof Ionicons.glyphMap;
};

const LEMBRETES_INICIAIS: Lembrete[] = [
  {
    id: "1",
    titulo: "Tomar o anticoncepcional",
    descricao: "Todos os dias no mesmo horário",
    hora: "21:00",
    icone: "medkit-outline",
  },
  {
    id: "2",
    titulo: "Beber água",
    descricao: "Mantenha-se hidratada",
    hora: "15:00",
    icone: "water-outline",
  },
  {
    id: "3",
    titulo: "Registrar no diário íntimo",
    descricao: "Como você está se sentindo hoje?",
    hora: "20:30",
    icone: "book-outline",
  },
];

export default function Lembretes() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const [lembretes, setLembretes] = useState<Lembrete[]>(LEMBRETES_INICIAIS);

  if (!fontsLoaded) {
    return null;
  }

  // O primeiro item da lista assume o papel de "Próximo Lembrete" em destaque
  const proximoLembrete = lembretes.length > 0 ? lembretes[0] : null;
  const outrosLembretes = lembretes.length > 1 ? lembretes.slice(1) : [];

  // Função para concluir/remover o lembrete em destaque
  const concluirLembreteDestaque = () => {
    Alert.alert(
      "Tudo certo!",
      "Você confirmou este lembrete. Deseja removê-lo da lista?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sim, concluir",
          onPress: () => {
            // Remove o primeiro item da lista
            setLembretes(lembretes.slice(1));
          },
        },
      ],
    );
  };

  // Função para adicionar novo lembrete de teste
  const adicionarLembrete = () => {
    const novoId = String(Date.now());
    const novoLembrete: Lembrete = {
      id: novoId,
      titulo: "Consulta ginecológica",
      descricao: "Unidade de saúde mais próxima",
      hora: "Amanhã, 08:00",
      icone: "heart-outline",
    };

    setLembretes([...lembretes, novoLembrete]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topo}>
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={26} color="#844D26" />
          </TouchableOpacity>
        </View>

        <Text style={styles.titulo}>Lembretes</Text>

        {/* 1. DESTAQUE INTELIGENTE (O mais urgente do momento) */}
        {proximoLembrete ? (
          <View style={styles.bannerAlerta}>
            <View style={styles.bannerCabecalho}>
              <View style={styles.tagContainer}>
                <Ionicons name="alert-circle" size={14} color="#D9534F" />
                <Text style={styles.bannerTag}>PRÓXIMO HORÁRIO</Text>
              </View>
              <Text style={styles.bannerHora}>{proximoLembrete.hora}</Text>
            </View>

            <View style={styles.bannerConteudo}>
              <View style={styles.bannerIconeBolha}>
                <Ionicons
                  name={proximoLembrete.icone}
                  size={24}
                  color="#D9534F"
                />
              </View>
              <View style={styles.bannerTextos}>
                <Text style={styles.bannerTitulo}>
                  {proximoLembrete.titulo}
                </Text>
                <Text style={styles.bannerDescricao}>
                  {proximoLembrete.descricao}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.botaoConcluir}
              onPress={concluirLembreteDestaque}
            >
              <Text style={styles.textoBotaoConcluir}>Já tomei / Feito</Text>
              <Ionicons
                name="checkmark-circle-outline"
                size={16}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.vazioContainer}>
            <Ionicons
              name="checkmark-done-circle-outline"
              size={48}
              color="#AA7103"
            />
            <Text style={styles.vazioTexto}>
              Nenhum lembrete pendente por enquanto!
            </Text>
          </View>
        )}

        {/* 2. OUTROS AVISOS (Apenas se houver mais de um) */}
        {outrosLembretes.length > 0 && (
          <>
            <Text style={styles.subtituloSecao}>Outros Lembretes</Text>

            {outrosLembretes.map((item) => (
              <View key={item.id} style={styles.card}>
                <View style={styles.iconeBolha}>
                  <Ionicons name={item.icone} size={22} color="#d9544fa7" />
                </View>

                <View style={styles.cardTextos}>
                  <Text style={styles.cardTitulo}>{item.titulo}</Text>
                  <Text style={styles.cardDescricao}>{item.descricao}</Text>
                </View>

                <Text style={styles.hora}>{item.hora}</Text>
              </View>
            ))}
          </>
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        activeOpacity={0.85}
        onPress={adicionarLembrete}
      >
        <Ionicons name="add" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFCF7",
  },
  container: {
    paddingHorizontal: 25,
    paddingTop: 8,
    paddingBottom: 110,
  },
  topo: {
    marginBottom: 14,
  },
  botaoVoltar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FEE9BC",
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 26,
    color: "#844D26",
    marginBottom: 15,
  },
  // Estilos do Banner Principal em Destaque
  bannerAlerta: {
    backgroundColor: "#FFF2F2",
    borderRadius: 20,
    padding: 16,
    marginBottom: 25,
    borderWidth: 1.5,
    borderColor: "#F8D7D7",
  },
  bannerCabecalho: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  tagContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  bannerTag: {
    fontFamily: "Poppins_700Bold",
    fontSize: 10,
    color: "#D9534F",
    letterSpacing: 1,
  },
  bannerHora: {
    fontFamily: "Poppins_700Bold",
    fontSize: 13,
    color: "#D9534F",
  },
  bannerConteudo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  bannerIconeBolha: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    shadowColor: "#D9534F",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  bannerTextos: {
    flex: 1,
  },
  bannerTitulo: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: "#844D26",
  },
  bannerDescricao: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: "#D9534F",
    marginTop: 2,
  },
  botaoConcluir: {
    backgroundColor: "#D9534F",
    borderRadius: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  textoBotaoConcluir: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: "#FFFFFF",
  },
  subtituloSecao: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: "#D9534F",
    marginBottom: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#F6EBD6",
  },
  iconeBolha: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FEE9BC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cardTextos: {
    flex: 1,
    paddingRight: 8,
  },
  cardTitulo: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: "#844D26",
  },
  cardDescricao: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: "#D9534F",
    marginTop: 2,
  },
  hora: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: "#D9534F",
  },
  botaoAdicionar: {
    position: "absolute",
    right: 25,
    bottom: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#D9534F",
    alignItems: "center",
    justifyContent: "center",
  },
  vazioContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 30,
    backgroundColor: "#fafafa",
    borderRadius: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#F6EBD6",
  },
  vazioTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: "#ed9c9999",
    marginTop: 8,
    textAlign: "center",
  },
});
