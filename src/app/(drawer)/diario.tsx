import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { fmt, formatarBR } from "../../utils/ciclo";

const STORAGE_DIARIO = "@projeto:diario";
const LIMITE = 1000;

type Anotacao = {
  id: string;
  data: string;
  humor: string | null;
  texto: string;
};

export default function Diario() {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<React.ElementRef<typeof ScrollView>>(null);

  const [texto, setTexto] = useState("");
  const [humor, setHumor] = useState<string | null>(null);
  const [anotacoes, setAnotacoes] = useState<Anotacao[]>([]);
  const [editandoId, setEditandoId] = useState<string | null>(null);

  const carregar = useCallback(() => {
    AsyncStorage.getItem(STORAGE_DIARIO)
      .then((s) => setAnotacoes(s ? JSON.parse(s) : []))
      .catch(console.error);
  }, []);

  useFocusEffect(carregar);

  const persistir = async (lista: Anotacao[]) => {
    setAnotacoes(lista);
    try {
      await AsyncStorage.setItem(STORAGE_DIARIO, JSON.stringify(lista));
    } catch (e) {
      console.error("Erro ao salvar diário:", e);
    }
  };

  const iniciarEdicao = (a: Anotacao) => {
    setEditandoId(a.id);
    setTexto(a.texto);
    setHumor(a.humor);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const cancelarEdicao = () => {
    setEditandoId(null);
    setTexto("");
    setHumor(null);
  };

  const salvar = async () => {
    if (!texto.trim()) {
      Alert.alert("Diário vazio", "Escreva alguma coisa antes de salvar.");
      return;
    }

    if (editandoId) {
      const atualizada = anotacoes.map((a) =>
        a.id === editandoId ? { ...a, texto: texto.trim(), humor } : a,
      );
      await persistir(atualizada);
      cancelarEdicao();
      Alert.alert("Atualizado!", "Sua anotação foi editada.");
      return;
    }

    const nova: Anotacao = {
      id: String(Date.now()),
      data: fmt(new Date()),
      humor,
      texto: texto.trim(),
    };

    await persistir([nova, ...anotacoes]);
    setTexto("");
    setHumor(null);
    Alert.alert("Salvo!", "Sua anotação foi guardada com carinho.");
  };

  const apagar = (id: string) => {
    Alert.alert("Apagar anotação", "Tem certeza? Isso não pode ser desfeito.", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Apagar",
        style: "destructive",
        onPress: () => {
          if (editandoId === id) cancelarEdicao();
          persistir(anotacoes.filter((a) => a.id !== id));
        },
      },
    ]);
  };

  return (
    <View style={styles.tela}>
      {/* CABEÇALHO AMARELO */}
      <LinearGradient
        colors={["#FFE3A3", "#FFF0C9"]}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <View style={styles.headerLinha}>
          {router.canGoBack() ? (
            <TouchableOpacity
              style={styles.botaoRedondo}
              onPress={() => router.back()}
            >
              <Ionicons name="chevron-back" size={22} color="#844D26" />
            </TouchableOpacity>
          ) : (
            <View style={styles.botaoRedondoVazio} />
          )}
        </View>

        <Text style={styles.titulo}>Meu Diário Íntimo</Text>
        <Text style={styles.subtitulo}></Text>
      </LinearGradient>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[
            styles.container,
            { paddingBottom: insets.bottom + 40 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.pergunta}>
            {editandoId ? "Editando anotação" : "Como você está hoje?"}
          </Text>

          <View style={styles.caixaTexto}>
            <TextInput
              style={styles.input}
              placeholder="Escreva seu diário aqui..."
              placeholderTextColor="#C9A66B"
              multiline
              maxLength={LIMITE}
              value={texto}
              onChangeText={setTexto}
              textAlignVertical="top"
            />
            <Text style={styles.contador}>
              {texto.length}/{LIMITE}
            </Text>
          </View>

          <TouchableOpacity style={styles.botaoSalvar} onPress={salvar}>
            <Ionicons name="save-outline" size={20} color="#FFFFFF" />
            <Text style={styles.botaoSalvarTexto}>
              {editandoId ? "Salvar alterações" : "Salvar Diário"}
            </Text>
          </TouchableOpacity>

          {editandoId && (
            <TouchableOpacity
              style={styles.botaoCancelar}
              onPress={cancelarEdicao}
            >
              <Text style={styles.botaoCancelarTexto}>Cancelar edição</Text>
            </TouchableOpacity>
          )}

          {anotacoes.length > 0 && (
            <View style={styles.historico}>
              <Text style={styles.historicoTitulo}>Suas anotações</Text>

              {anotacoes.map((a) => (
                <View
                  key={a.id}
                  style={[
                    styles.anotacao,
                    editandoId === a.id && styles.anotacaoEditando,
                  ]}
                >
                  <View style={styles.anotacaoTopo}>
                    <Text style={styles.anotacaoData}>
                      {formatarBR(a.data)}
                    </Text>

                    <View style={styles.acoes}>
                      <TouchableOpacity
                        onPress={() => iniciarEdicao(a)}
                        hitSlop={8}
                      >
                        <Ionicons
                          name="pencil-outline"
                          size={18}
                          color="#D98E2B"
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => apagar(a.id)}
                        hitSlop={8}
                      >
                        <Ionicons
                          name="trash-outline"
                          size={18}
                          color="#E9735E"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <Text style={styles.anotacaoTexto}>{a.texto}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#FFF5DF" },

  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: "hidden",
    borderBottomWidth: 1,
    borderColor: "#F5C16C",
  },
  headerLinha: { height: 36, marginBottom: 10, justifyContent: "center" },
  botaoRedondo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFF8EA",
    alignItems: "center",
    justifyContent: "center",
  },
  botaoRedondoVazio: { width: 36, height: 36 },
  titulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 26,
    color: "#844D26",
  },
  subtitulo: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: "#844D26",
    marginTop: 2,
    maxWidth: "70%",
    lineHeight: 18,
  },

  container: { padding: 25 },
  pergunta: {
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
    color: "#844D26",
    marginBottom: 12,
  },
  caixaTexto: {
    backgroundColor: "#FFF8EA",
    borderWidth: 1,
    borderColor: "#F5C16C",
    borderRadius: 20,
    padding: 14,
    minHeight: 170,
  },
  input: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: "#5C3A21",
    minHeight: 130,
  },
  contador: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: "#AA7103",
    textAlign: "right",
  },

  botaoSalvar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#D98E2B",
    borderRadius: 20,
    paddingVertical: 14,
    marginTop: 16,
  },
  botaoSalvarTexto: {
    fontFamily: "Poppins_700Bold",
    fontSize: 15,
    color: "#FFFFFF",
  },

  botaoCancelar: {
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 8,
  },
  botaoCancelarTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: "#AA7103",
  },

  historico: { marginTop: 30, gap: 10 },
  historicoTitulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
    color: "#844D26",
    marginBottom: 4,
  },
  anotacao: {
    backgroundColor: "#FFF8EA",
    borderWidth: 1,
    borderColor: "#F5C16C",
    borderRadius: 16,
    padding: 14,
  },
  anotacaoEditando: {
    borderColor: "#D98E2B",
    borderWidth: 2,
  },
  anotacaoTopo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  acoes: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  anotacaoData: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: "#AA7103",
  },
  anotacaoTexto: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: "#5C3A21",
    lineHeight: 20,
  },
});
