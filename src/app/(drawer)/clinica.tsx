import { Ionicons } from "@expo/vector-icons";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Mensagem = {
  id: string;
  autor: "bot" | "user";
  texto: string;
};

type DadosAgendamento = {
  exame?: string;
  dia?: string;
  horario?: string;
  nome?: string;
};

type Etapa = "exame" | "dia" | "horario" | "nome" | "confirmar" | "fim";

const EXAMES = [
  "Papanicolau (preventivo)",
  "Ultrassonografia transvaginal",
  "Mamografia",
  "Colposcopia",
  "Consulta ginecológica",
];

const HORARIOS = ["08:00", "09:30", "10:30", "14:00", "15:30"];

function proximosDias(): string[] {
  const dias: string[] = [];
  const d = new Date();

  while (dias.length < 5) {
    d.setDate(d.getDate() + 1);

    if (d.getDay() !== 0 && d.getDay() !== 6) {
      dias.push(
        d.toLocaleDateString("pt-BR", {
          weekday: "short",
          day: "2-digit",
          month: "2-digit",
        }),
      );
    }
  }

  return dias;
}

function Header() {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.botaoMenu}
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      >
        <Ionicons name="menu" size={26} color="#844D26" />
      </TouchableOpacity>
    </View>
  );
}

export default function Clinica() {
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [etapa, setEtapa] = useState<Etapa>("exame");
  const [dados, setDados] = useState<DadosAgendamento>({});
  const [opcoes, setOpcoes] = useState<string[]>([]);
  const [texto, setTexto] = useState("");
  const [digitando, setDigitando] = useState(false);
  const [nomeUsuario, setNomeUsuario] = useState("");

  const lista = useRef<FlatList<Mensagem>>(null);
  const contadorId = useRef(0);

  function gerarId(sufixo: string) {
    contadorId.current += 1;
    return `${Date.now()}-${contadorId.current}-${sufixo}`;
  }

  // Busca o nome da pessoa cadastrada
  useEffect(() => {
    async function carregarUsuario() {
      try {
        const usuarioSalvo = await AsyncStorage.getItem("@projeto:usuario");

        if (usuarioSalvo) {
          const usuario = JSON.parse(usuarioSalvo);
          setNomeUsuario(usuario.name || "");
        }
      } catch (error) {
        console.log("Erro ao carregar usuário:", error);
      }
    }

    carregarUsuario();

    botDiz(
      "Olá! Somos da clínica Elíriz.\n\nQual exame você deseja marcar?",
      EXAMES,
      "exame",
    );
  }, []);

  function botDiz(
    msg: string,
    novasOpcoes: string[] = [],
    proximaEtapa?: Etapa,
  ) {
    setOpcoes([]);
    setDigitando(true);

    setTimeout(() => {
      setMensagens((m) => [
        ...m,
        { id: gerarId("b"), autor: "bot", texto: msg },
      ]);

      setOpcoes(novasOpcoes);

      if (proximaEtapa) {
        setEtapa(proximaEtapa);
      }

      setDigitando(false);
    }, 700);
  }

  function usuarioDiz(msg: string) {
    setMensagens((m) => [
      ...m,
      { id: gerarId("u"), autor: "user", texto: msg },
    ]);
  }

  function escolher(valor: string) {
    if (valor === "Novo agendamento" || valor === "Cancelar") {
      reiniciar();
      return;
    }

    usuarioDiz(valor);

    if (etapa === "exame") {
      setDados((d) => ({ ...d, exame: valor }));

      botDiz(
        "Ótima escolha! Para qual dia você prefere?",
        proximosDias(),
        "dia",
      );
    } else if (etapa === "dia") {
      setDados((d) => ({ ...d, dia: valor }));

      botDiz("E qual horário fica melhor?", HORARIOS, "horario");
    } else if (etapa === "horario") {
      const novosDados = {
        ...dados,
        horario: valor,
        nome: nomeUsuario,
      };

      setDados(novosDados);

      // Se encontrou o nome cadastrado, pula a etapa de digitação
      if (nomeUsuario.trim()) {
        botDiz(
          `Confira os dados do seu agendamento:\n\n` +
            `Exame: ${novosDados.exame}\n` +
            `Data: ${novosDados.dia}\n` +
            `Horário: ${novosDados.horario}\n` +
            `Paciente: ${novosDados.nome}\n\n` +
            `Posso confirmar?`,
          ["Confirmar", "Cancelar"],
          "confirmar",
        );
      } else {
        botDiz("Para finalizar, qual é o seu nome completo?", [], "nome");
      }
    } else if (etapa === "confirmar") {
      const codigo = "AG-" + Math.floor(1000 + Math.random() * 9000);

      botDiz(
        `✅ Agendamento confirmado (simulação)!\n\n` +
          `Paciente: ${dados.nome}\n` +
          `Exame: ${dados.exame}\n` +
          `Data: ${dados.dia}\n` +
          `Horário: ${dados.horario}\n` +
          `Código: ${codigo}\n\n` +
          `Lembre-se: leve um documento com foto. Cuidamos de você!`,
        ["Novo agendamento"],
        "fim",
      );
    }
  }

  function reiniciar() {
    setMensagens([]);
    setDados({});
    setTexto("");
    setOpcoes([]);

    botDiz(
      "Vamos começar um novo agendamento!\n\nQual exame você deseja marcar?",
      EXAMES,
      "exame",
    );
  }

  function enviarTexto() {
    const nome = texto.trim();

    if (etapa !== "nome" || nome.length < 3) return;

    setTexto("");
    usuarioDiz(nome);

    const novos = { ...dados, nome };
    setDados(novos);

    botDiz(
      `Confira os dados:\n\n${novos.exame}\n${novos.dia} às ${novos.horario}\nPaciente: ${nome}\n\nPosso confirmar?`,
      ["Confirmar", "Cancelar"],
      "confirmar",
    );
  }

  const renderMensagem = ({ item }: { item: Mensagem }) => (
    <View
      style={[
        styles.balao,
        item.autor === "user" ? styles.balaoUser : styles.balaoBot,
      ]}
    >
      <Text style={item.autor === "user" ? styles.textoUser : styles.textoBot}>
        {item.texto}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <FlatList
          ref={lista}
          data={mensagens}
          keyExtractor={(i) => i.id}
          renderItem={renderMensagem}
          contentContainerStyle={styles.listaConteudo}
          onContentSizeChange={() =>
            lista.current?.scrollToEnd({ animated: true })
          }
          ListFooterComponent={
            <>
              {digitando && <Text style={styles.digitando}>digitando...</Text>}

              <View style={styles.opcoes}>
                {opcoes.map((o) => (
                  <TouchableOpacity
                    key={o}
                    style={styles.opcao}
                    onPress={() => escolher(o)}
                  >
                    <Text style={styles.opcaoTexto}>{o}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          }
        />

        {etapa === "nome" && !digitando && (
          <View style={styles.barraInput}>
            <TextInput
              style={styles.input}
              placeholder="Digite seu nome completo"
              placeholderTextColor="#B08A7A"
              value={texto}
              onChangeText={setTexto}
              onSubmitEditing={enviarTexto}
            />

            <TouchableOpacity style={styles.enviar} onPress={enviarTexto}>
              <Text style={styles.enviarTexto}>Enviar</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </View>
  );
}

const TOPO =
  Platform.OS === "android" ? (StatusBar.currentHeight || 24) + 12 : 56;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF1D6",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: TOPO,
    paddingBottom: 12,
    paddingHorizontal: 20,
    backgroundColor: "#FFF1D6",
  },

  botaoMenu: {
    padding: 4,
  },

  keyboardView: {
    flex: 1,
  },

  listaConteudo: {
    padding: 16,
  },

  balao: {
    maxWidth: "85%",
    padding: 14,
    borderRadius: 18,
    marginBottom: 10,
  },

  balaoBot: {
    alignSelf: "flex-start",
    backgroundColor: "#FFD6C4",
    borderWidth: 1.5,
    borderColor: "#F26B5E",
  },

  balaoUser: {
    alignSelf: "flex-end",
    backgroundColor: "#F26B5E",
  },

  textoBot: {
    color: "#5A2A12",
    fontSize: 15,
  },

  textoUser: {
    color: "#FFFFFF",
    fontSize: 15,
  },

  digitando: {
    color: "#A8582B",
    fontStyle: "italic",
    marginBottom: 8,
  },

  opcoes: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },

  opcao: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#FFF6E6",
    borderWidth: 1.5,
    borderColor: "#F26B5E",
  },

  opcaoTexto: {
    color: "#5A2A12",
    fontWeight: "600",
  },

  barraInput: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: "#FFE2B0",
    borderTopWidth: 1.5,
    borderColor: "#F5B35E",
  },

  input: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    paddingHorizontal: 18,
    backgroundColor: "#FFF6E6",
    color: "#5A2A12",
  },

  enviar: {
    backgroundColor: "#F26B5E",
    borderRadius: 23,
    paddingHorizontal: 22,
    justifyContent: "center",
  },

  enviarTexto: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
