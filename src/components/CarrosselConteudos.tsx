import { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

import { CONTEUDOS } from "../data/conteudos";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 50;
const GAP = 12;

const TEMA = {
  gradiente: ["#E2EBC3", "#C8DBA0"] as [string, string],
  titulo: "#2F3E1A",
  texto: "#4F5F32",
  tagFundo: "#F3F7E6",
  tagTexto: "#3E5220",
};

export default function CarrosselConteudos() {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const listaRef = useRef<FlatList>(null);

  function abrirConteudo(id: string) {
    router.push({ pathname: "/conteudo/[id]", params: { id } });
  }

  return (
    <View>
      <Text style={styles.tituloSecao}>Conteúdos</Text>

      <FlatList
        ref={listaRef}
        data={CONTEUDOS}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + GAP}
        snapToAlignment="start"
        decelerationRate="fast"
        contentContainerStyle={{ gap: GAP }}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(
            e.nativeEvent.contentOffset.x / (CARD_WIDTH + GAP),
          );

          setIndiceAtual(i);
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => abrirConteudo(item.id)}
          >
            <LinearGradient
              colors={TEMA.gradiente}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <View style={styles.circuloGrande} pointerEvents="none" />

              <View style={styles.circuloPequeno} pointerEvents="none" />

              <View style={[styles.tag, { backgroundColor: TEMA.tagFundo }]}>
                <Text style={[styles.tagTexto, { color: TEMA.tagTexto }]}>
                  {item.tag}
                </Text>
              </View>

              <Text
                style={[
                  styles.titulo,
                  { color: TEMA.titulo },
                  item.imagem ? styles.tituloComImagem : null,
                ]}
              >
                {item.titulo}
              </Text>

              <Text style={[styles.descricao, { color: TEMA.texto }]}>
                {item.descricao}
              </Text>

              <Text style={[styles.lerMais, { color: TEMA.titulo }]}>
                Ler mais →
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      />

      <View style={styles.pontos}>
        {CONTEUDOS.map((c, i) => (
          <View
            key={c.id}
            style={[styles.ponto, i === indiceAtual && styles.pontoAtivo]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tituloSecao: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
    color: "#844D26",
    marginBottom: 14,
  },

  card: {
    width: CARD_WIDTH,
    borderRadius: 24,
    padding: 20,
    overflow: "hidden",
    minHeight: 190,
    justifyContent: "space-between",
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

  imagemCard: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 84,
    height: 84,
  },

  tag: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    marginBottom: 12,
  },

  tagTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 11,
  },

  titulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
    lineHeight: 26,
    marginBottom: 6,
    maxWidth: "85%",
  },

  tituloComImagem: {
    maxWidth: "68%",
  },

  descricao: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    lineHeight: 18,
    maxWidth: "75%",
    marginBottom: 14,
  },

  lerMais: {
    fontFamily: "Poppins_700Bold",
    fontSize: 12,
  },

  pontos: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 12,
  },

  ponto: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#E0A261",
    opacity: 0.4,
  },

  pontoAtivo: {
    width: 20,
    backgroundColor: "#E9735E",
    opacity: 1,
  },
});
