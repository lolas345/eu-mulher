import { useState } from "react";

import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";

type IconeNome = keyof typeof Ionicons.glyphMap;

function Linha({
  icone,
  titulo,
  ultima,
  onPress,
}: {
  icone: IconeNome;
  titulo: string;
  ultima?: boolean;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.linha, !ultima && styles.linhaBorda]}
      activeOpacity={0.6}
      onPress={onPress}
    >
      <View style={styles.iconeBolha}>
        <Ionicons name={icone} size={20} color="#D9534F" />
      </View>
      <Text style={styles.linhaTitulo}>{titulo}</Text>
      <Ionicons name="chevron-forward" size={20} color="#D9C7A8" />
    </TouchableOpacity>
  );
}

function LinhaSwitch({
  icone,
  titulo,
  inicial,
  ultima,
}: {
  icone: IconeNome;
  titulo: string;
  inicial: boolean;
  ultima?: boolean;
}) {
  const [ativo, setAtivo] = useState(inicial);

  return (
    <View style={[styles.linha, !ultima && styles.linhaBorda]}>
      <View style={styles.iconeBolha}>
        <Ionicons name={icone} size={20} color="#D9534F" />
      </View>
      <Text style={styles.linhaTitulo}>{titulo}</Text>
      <Switch
        value={ativo}
        onValueChange={setAtivo}
        trackColor={{ false: "#EADFCB", true: "#F2B8B5" }}
        thumbColor={ativo ? "#D9534F" : "#FFFFFF"}
      />
    </View>
  );
}

export default function Configuracoes() {
  const navigation = useNavigation();

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topo}>
          <TouchableOpacity
            style={styles.botaoMenu}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Ionicons name="menu" size={26} color="#844D26" />
          </TouchableOpacity>
        </View>

        <Text style={styles.titulo}>Configurações</Text>

        <Text style={styles.secao}>Conta</Text>
        <View style={styles.grupo}>
          <Linha
            icone="person-outline"
            titulo="Editar perfil"
            onPress={() => router.push("/perfil")}
          />
          <Linha icone="lock-closed-outline" titulo="Alterar senha" ultima />
        </View>

        <Text style={styles.secao}>Preferências</Text>
        <View style={styles.grupo}>
          <LinhaSwitch
            icone="notifications-outline"
            titulo="Notificações"
            inicial
          />
          <LinhaSwitch
            icone="alarm-outline"
            titulo="Lembretes diários"
            inicial
          />
          <Linha icone="language-outline" titulo="Idioma" ultima />
        </View>

        <Text style={styles.secao}>Privacidade</Text>
        <View style={styles.grupo}>
          <LinhaSwitch
            icone="finger-print-outline"
            titulo="Bloqueio com senha"
            inicial={false}
          />
          <Linha
            icone="shield-checkmark-outline"
            titulo="Dados e privacidade"
            ultima
          />
        </View>

        <Text style={styles.secao}>Geral</Text>
        <View style={styles.grupo}>
          <Linha
            icone="information-circle-outline"
            titulo="Sobre o projeto"
            onPress={() => router.push("/sobre")}
          />
          <Linha icone="help-circle-outline" titulo="Ajuda" ultima />
        </View>

        <TouchableOpacity style={styles.botaoSair} activeOpacity={0.7}>
          <Ionicons name="log-out-outline" size={20} color="#D9534F" />
          <Text style={styles.textoSair}>Sair da conta</Text>
        </TouchableOpacity>
      </ScrollView>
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
    paddingBottom: 40,
  },

  topo: {
    marginBottom: 14,
  },

  botaoMenu: {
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
    marginBottom: 8,
  },

  secao: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: "#AA7103",
    marginTop: 20,
    marginBottom: 10,
  },

  grupo: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#F6EBD6",
    paddingHorizontal: 14,
  },

  linha: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },

  linhaBorda: {
    borderBottomWidth: 1,
    borderBottomColor: "#F6EBD6",
  },

  iconeBolha: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FCE1E1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  linhaTitulo: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: "#844D26",
  },

  botaoSair: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 28,
    paddingVertical: 14,
    borderRadius: 18,
    backgroundColor: "#FCE1E1",
  },

  textoSair: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: "#D9534F",
  },
});
