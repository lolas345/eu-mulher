import { useCallback, useMemo, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Ellipse, G } from "react-native-svg";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import {
  STORAGE_KEY,
  addDays,
  calcularCiclo,
  diaDaMenstruacao,
  diffDays,
  fmt,
  parse,
} from "../utils/ciclo";

const LETRAS = ["D", "S", "T", "Q", "Q", "S", "S"];

function Flor({ size = 170 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="-60 -60 120 120">
      <G fill="#E9735E" opacity={0.28}>
        {[0, 72, 144, 216, 288].map((r) => (
          <Ellipse
            key={r}
            cx={0}
            cy={-26}
            rx={13}
            ry={28}
            transform={`rotate(${r})`}
          />
        ))}
      </G>
    </Svg>
  );
}

export default function CardCiclo() {
  const [dias, setDias] = useState<string[]>([]);
  const hoje = fmt(new Date());

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(STORAGE_KEY)
        .then((s) => setDias(s ? JSON.parse(s) : []))
        .catch(console.error);
    }, []),
  );

  const alternarDia = (dia: string) => {
    const novo = dias.includes(dia)
      ? dias.filter((d) => d !== dia)
      : [...dias, dia];
    setDias(novo);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novo)).catch(
      console.error,
    );
  };

  const ciclo = useMemo(() => calcularCiclo(dias), [dias]);
  const diaAtual = diaDaMenstruacao(dias, hoje);
  const faltam = ciclo.proxima ? diffDays(hoje, ciclo.proxima) : null;

  const semana = Array.from({ length: 7 }, (_, i) => addDays(hoje, i - 3));

  let rotulo = "Registre seu ciclo";
  let destaque = "Comece aqui";
  if (diaAtual) {
    rotulo = "Menstruação";
    destaque = `Dia ${diaAtual}`;
  } else if (faltam !== null) {
    rotulo = "Próxima menstruação";
    destaque =
      faltam === 0 ? "É hoje" : faltam === 1 ? "Em 1 dia" : `Em ${faltam} dias`;
  }

  const estiloDia = (d: string) => {
    if (dias.includes(d)) return styles.diaMenstruada;
    if (ciclo.previstos.includes(d)) return styles.diaPrevista;
    if (ciclo.fertil.includes(d)) return styles.diaFertil;
    return null;
  };

  return (
    <LinearGradient colors={["#FFD3C7", "#FFE8D2"]} style={styles.card}>
      <View style={styles.flor} pointerEvents="none">
        <Flor />
      </View>

      <Text style={styles.rotulo}>{rotulo}</Text>
      <Text style={styles.destaque}>{destaque}</Text>
      <Text style={styles.detalhe}>
        {ciclo.proxima
          ? `Ciclo médio de ${ciclo.cicloMedio} dias`
          : "Marque os dias da menstruação para ver as previsões."}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/calendario")}
      >
        <Text style={styles.botaoTexto}>Ver calendário completo</Text>
        <Ionicons name="chevron-forward" size={16} color="#844D26" />
      </TouchableOpacity>

      <View style={styles.semana}>
        {semana.map((d) => {
          const ehHoje = d === hoje;
          return (
            <View key={d} style={styles.diaColuna}>
              <Text style={styles.diaLetra}>{LETRAS[parse(d).getDay()]}</Text>
              <TouchableOpacity
                onPress={() => alternarDia(d)}
                style={[styles.dia, estiloDia(d), ehHoje && styles.diaHoje]}
              >
                <Text
                  style={[
                    styles.diaNumero,
                    dias.includes(d) && !ehHoje && { color: "#FFFFFF" },
                    ehHoje && { color: "#E9735E" },
                  ]}
                >
                  {parse(d).getDate()}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
      <Text style={styles.dica}>
        Toque em um dia para marcar ou desmarcar a menstruação.
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F0A090",
    marginBottom: 24,
  },
  flor: { position: "absolute", right: -30, top: 0 },
  rotulo: { fontFamily: "Poppins_600SemiBold", fontSize: 15, color: "#844D26" },
  destaque: {
    fontFamily: "Poppins_700Bold",
    fontSize: 38,
    color: "#D2573F",
    lineHeight: 46,
  },
  detalhe: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: "#844D26",
    maxWidth: "70%",
  },
  botao: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 4,
    backgroundColor: "#FFF5DF",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginTop: 14,
  },
  botaoTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: "#842626",
  },
  semana: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 22,
  },
  diaColuna: { alignItems: "center", gap: 6 },
  diaLetra: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 11,
    color: "#aa0303",
  },
  dia: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(233,115,94,0.22)",
  },
  diaNumero: { fontFamily: "Poppins_700Bold", fontSize: 15, color: "#842626" },
  diaMenstruada: { backgroundColor: "#E9735E" },
  diaPrevista: {
    borderWidth: 2,
    borderColor: "#E9735E",
    borderStyle: "dashed",
    backgroundColor: "transparent",
  },
  diaFertil: { backgroundColor: "#FFE3A3" },
  diaHoje: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFF5DF",
  },
  dica: {
    fontFamily: "Poppins_400Regular",
    fontSize: 10,
    color: "#b34e4e",
    marginTop: 12,
    textAlign: "center",
  },
});
