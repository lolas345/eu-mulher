import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CONTEUDOS } from "../../data/conteudos";

export default function PaginaConteudo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = CONTEUDOS.find((c) => c.id === id);

  if (!item) {
    return (
      <SafeAreaView style={styles.tela}>
        <Text style={styles.naoEncontrado}>Conteúdo não encontrado.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={styles.voltar} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#769d4e" />
        </Pressable>

        {item.imagem ? (
          <Image
            source={item.imagem}
            style={styles.imagem}
            resizeMode="cover"
          />
        ) : (
          <View
            style={[
              styles.imagem,
              styles.imagemIcone,
              { backgroundColor: item.fundo },
            ]}
          >
            <Ionicons name={item.icone} size={64} color={item.cor} />
          </View>
        )}

        <Text style={styles.titulo}>{item.titulo}</Text>

        {item.texto.map((paragrafo, i) => (
          <Text key={i} style={styles.paragrafo}>
            {paragrafo}
          </Text>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#fff9ed",
  },

  scroll: {
    padding: 20,
    paddingBottom: 60,
  },

  voltar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#d0f3bf",
    borderWidth: 1,
    borderColor: "#d0f3bf",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  imagem: {
    width: "100%",
    height: 200,
    borderRadius: 24,
    marginBottom: 18,
  },

  imagemIcone: {
    alignItems: "center",
    justifyContent: "center",
  },

  titulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 28,
    color: "#844D26",
    marginBottom: 12,
  },

  paragrafo: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    lineHeight: 24,
    color: "#844D26",
    marginBottom: 12,
  },

  naoEncontrado: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: "#844D26",
    padding: 24,
  },
});
