import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";

import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface Mensagem {
  id: string;
  texto: string;
  tipo: "bot" | "usuario";
}

const mensagemInicial: Mensagem[] = [
  {
    id: "1",
    texto:
      "Olá! Precisa de ajuda com alguma coisa? Posso fornecer informações sobre ciclo menstrual, menstruação, sintomas e autocuidado.",
    tipo: "bot",
  },
];

function gerarResposta(pergunta: string) {
  const texto = pergunta.toLowerCase();

  if (
    texto.includes("ciclo") ||
    texto.includes("fase") ||
    texto.includes("ovulação")
  ) {
    return "O ciclo menstrual possui diferentes fases: menstruação, fase folicular, ovulação e fase lútea. Cada uma tem características próprias! Quer conhecer alguma delas melhor?";
  }

  if (
    texto.includes("menstruação") ||
    texto.includes("menstruacao") ||
    texto.includes("atraso")
  ) {
    return "A menstruação faz parte do ciclo menstrual. A duração e o intervalo entre os ciclos podem variar. Se houver atrasos frequentes ou alguma preocupação, converse com um profissional de saúde.";
  }

  if (
    texto.includes("cólica") ||
    texto.includes("colica") ||
    texto.includes("dor")
  ) {
    return "Cólicas podem acontecer durante a menstruação. Descanso e uma compressa morna podem ajudar no conforto. Se a dor for intensa ou persistente, procure orientação de um profissional de saúde.";
  }

  if (
    texto.includes("sintoma") ||
    texto.includes("tpm") ||
    texto.includes("humor")
  ) {
    return "Os sintomas podem variar ao longo do ciclo. Algumas pessoas percebem mudanças de humor, sensibilidade nas mamas, cansaço ou cólicas. Cada corpo tem suas particularidades!";
  }

  if (
    texto.includes("obrigada") ||
    texto.includes("obrigado") ||
    texto.includes("valeu")
  ) {
    return "Por nada! Estou aqui para ajudar com informações sobre saúde menstrual e bem-estar.";
  }

  return "Entendi! Posso ajudar com informações sobre ciclo menstrual, menstruação, sintomas e autocuidado. Pode me contar um pouco mais sobre sua dúvida?";
}

export default function Chat() {
  const [mensagens, setMensagens] = useState<Mensagem[]>(mensagemInicial);
  const [texto, setTexto] = useState("");

  const listaRef = useRef<FlatList<Mensagem>>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      listaRef.current?.scrollToEnd({ animated: true });
    }, 100);

    return () => clearTimeout(timer);
  }, [mensagens]);

  function enviarMensagem() {
    const mensagem = texto.trim();

    if (!mensagem) return;

    const novaMensagem: Mensagem = {
      id: Date.now().toString(),
      texto: mensagem,
      tipo: "usuario",
    };

    setMensagens((anterior) => [...anterior, novaMensagem]);
    setTexto("");

    setTimeout(() => {
      const resposta: Mensagem = {
        id: (Date.now() + 1).toString(),
        texto: gerarResposta(mensagem),
        tipo: "bot",
      };

      setMensagens((anterior) => [...anterior, resposta]);
    }, 700);
  }

  function renderMensagem({ item }: { item: Mensagem }) {
    const ehBot = item.tipo === "bot";

    return (
      <View
        style={[
          styles.linhaMensagem,
          ehBot ? styles.mensagemEsquerda : styles.mensagemDireita,
        ]}
      >
        {ehBot && (
          <View style={styles.logoPequena}>
            <Text style={styles.logoTexto}>EM</Text>
          </View>
        )}

        <View
          style={[styles.balao, ehBot ? styles.balaoBot : styles.balaoUsuario]}
        >
          <Text style={styles.textoMensagem}>{item.texto}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <Text style={styles.titulo}>Assistente EuMulher</Text>
          <Ionicons name="sparkles-outline" size={21} color="#FFF8EF" />
        </View>

        {/* CONVERSA */}
        <LinearGradient
          colors={["#FFF0CE", "#FFFDF8", "#FFF5E9"]}
          locations={[0, 0.55, 1]}
          style={styles.conversa}
        >
          <FlatList
            ref={listaRef}
            data={mensagens}
            keyExtractor={(item) => item.id}
            renderItem={renderMensagem}
            contentContainerStyle={styles.lista}
            showsVerticalScrollIndicator={false}
          />

          {/* CAMPO DE DIGITAÇÃO */}
          <View style={styles.areaInput}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Digite sua mensagem..."
                placeholderTextColor="#B58D7B"
                value={texto}
                onChangeText={setTexto}
                multiline
                maxLength={500}
              />

              <Pressable style={styles.botaoEnviar} onPress={enviarMensagem}>
                <Ionicons name="send" size={19} color="#FFFFFF" />
              </Pressable>
            </View>

            <View style={styles.aviso}>
              <Ionicons
                name="information-circle-outline"
                size={12}
                color="#936F5B"
              />
              <Text style={styles.textoAviso}>
                As respostas são informativas
              </Text>
            </View>
          </View>
        </LinearGradient>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8EB",
  },

  header: {
    height: 60,
    backgroundColor: "#F58F7D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    elevation: 3,
  },

  titulo: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },

  conversa: {
    flex: 1,
  },

  lista: {
    paddingHorizontal: 15,
    paddingTop: 25,
    paddingBottom: 15,
    flexGrow: 1,
  },

  linhaMensagem: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 18,
    gap: 8,
  },

  mensagemEsquerda: {
    justifyContent: "flex-start",
  },

  mensagemDireita: {
    justifyContent: "flex-end",
  },

  logoPequena: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F9B3A3",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 3,
  },

  logoTexto: {
    color: "#A94F43",
    fontSize: 12,
    fontWeight: "bold",
    fontStyle: "italic",
  },

  balao: {
    maxWidth: "78%",
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 17,
  },

  balaoBot: {
    backgroundColor: "#FFFCF5",
    borderWidth: 1,
    borderColor: "#F6B39D",
    borderBottomLeftRadius: 5,
  },

  balaoUsuario: {
    backgroundColor: "#FAD0C1",
    borderBottomRightRadius: 5,
  },

  textoMensagem: {
    color: "#684B3E",
    fontSize: 14,
    lineHeight: 21,
  },

  areaInput: {
    paddingHorizontal: 13,
    paddingTop: 8,
    paddingBottom: 10,
  },

  inputContainer: {
    minHeight: 46,
    backgroundColor: "#FFFCF7",
    borderWidth: 1,
    borderColor: "#F5A58F",
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 15,
    paddingRight: 5,
  },

  input: {
    flex: 1,
    color: "#684B3E",
    fontSize: 13,
    maxHeight: 90,
    paddingVertical: 9,
  },

  botaoEnviar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F58F7D",
    justifyContent: "center",
    alignItems: "center",
  },

  aviso: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    marginTop: 7,
  },

  textoAviso: {
    fontSize: 9,
    color: "#936F5B",
  },
});
