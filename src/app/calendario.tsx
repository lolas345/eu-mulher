import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Ellipse, G } from "react-native-svg";

import {
  STORAGE_KEY,
  addDays,
  calcularCiclo,
  fmt,
  formatarBR,
} from "../utils/ciclo";

const COR = {
  fundo: "#FFF1EC",
  branco: "#FFFFFF",
  borda: "#F0A090",
  coral: "#E9735E",
  vermelho: "#D2573F",
  vinho: "#842626",
  vinhoClaro: "#B34E4E",
  amarelo: "#FFE3A3",
  amareloTexto: "#844D26",
};

const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];
const LETRAS = ["D", "S", "T", "Q", "Q", "S", "S"];

const ANTES = 6;
const DEPOIS = 12;
const TITULO_H = 44;
const LINHA_H = 48;
const ITEM_H = TITULO_H + LINHA_H * 6 + 14;

type Tipo = "menstruada" | "prevista" | "fertil" | null;
type Mes = { id: string; titulo: string; celulas: (string | null)[] };

function gerarMeses(): Mes[] {
  const base = new Date();
  return Array.from({ length: ANTES + DEPOIS + 1 }, (_, i) => {
    const d = new Date(base.getFullYear(), base.getMonth() - ANTES + i, 1, 12);
    const ano = d.getFullYear();
    const mes = d.getMonth();
    const deslocamento = d.getDay();
    const total = new Date(ano, mes + 1, 0).getDate();

    const celulas = Array.from({ length: 42 }, (_, c) => {
      const n = c - deslocamento + 1;
      return n >= 1 && n <= total ? fmt(new Date(ano, mes, n, 12)) : null;
    });

    return { id: `${ano}-${mes}`, titulo: `${MESES[mes]} ${ano}`, celulas };
  });
}

function Flor({ size = 130 }: { size?: number }) {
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

const Dia = memo(function Dia({
  dia,
  tipo,
  ehHoje,
  aoTocar,
}: {
  dia: string | null;
  tipo: Tipo;
  ehHoje: boolean;
  aoTocar: (d: string) => void;
}) {
  if (!dia) return <View style={styles.celula} />;

  return (
    <TouchableOpacity
      style={styles.celula}
      activeOpacity={0.7}
      onPress={() => aoTocar(dia)}
    >
      <View
        style={[
          styles.quadrado,
          tipo === "menstruada" && styles.qMenstruada,
          tipo === "prevista" && styles.qPrevista,
          tipo === "fertil" && styles.qFertil,
          ehHoje && styles.qHoje,
        ]}
      >
        <Text
          style={[
            styles.numero,
            tipo === "menstruada" && styles.nMenstruada,
            tipo === "prevista" && styles.nPrevista,
            tipo === "fertil" && styles.nFertil,
            ehHoje && tipo !== "menstruada" && styles.nHoje,
          ]}
        >
          {Number(dia.slice(8))}
        </Text>
      </View>
    </TouchableOpacity>
  );
});

export default function Calendario() {
  const insets = useSafeAreaInsets();
  const listaRef = useRef<FlatList<Mes>>(null);

  const [dias, setDias] = useState<string[]>([]);
  const [carregado, setCarregado] = useState(false);

  const hoje = fmt(new Date());
  const meses = useMemo(() => gerarMeses(), []);

  useEffect(() => {
    (async () => {
      try {
        const salvo = await AsyncStorage.getItem(STORAGE_KEY);
        if (salvo) setDias(JSON.parse(salvo));
      } catch (e) {
        console.error("Erro ao carregar calendário:", e);
      } finally {
        setCarregado(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (carregado)
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dias)).catch(
        console.error,
      );
  }, [dias, carregado]);

  const ciclo = useMemo(() => calcularCiclo(dias), [dias]);
  const duracao = ciclo.duracaoMedia;

  const { previstos, ferteis } = useMemo(() => {
    const prev = new Set<string>();
    const fert = new Set<string>();

    if (ciclo.proxima) {
      for (let k = 0; k < 8; k++) {
        const inicio = addDays(ciclo.proxima, k * ciclo.cicloMedio);
        for (let i = 0; i < ciclo.duracaoMedia; i++) {
          prev.add(addDays(inicio, i));
        }
        const ovulacao = addDays(inicio, -14);
        for (let i = -5; i <= 1; i++) fert.add(addDays(ovulacao, i));
      }
    }
    return { previstos: prev, ferteis: fert };
  }, [ciclo]);

  const marcados = useMemo(() => new Set(dias), [dias]);
  const aoTocarDia = useCallback(
    (dia: string) => {
      setDias((atual) => {
        const set = new Set(atual);
        if (set.has(dia)) {
          let d = dia;
          while (set.has(d)) {
            set.delete(d);
            d = addDays(d, 1);
          }
          return Array.from(set);
        }
        if (set.has(addDays(dia, -1))) {
          set.add(dia);
          return Array.from(set);
        }
        for (let i = 0; i < duracao; i++) set.add(addDays(dia, i));
        return Array.from(set);
      });
    },
    [duracao],
  );
  const tipoDoDia = (dia: string | null): Tipo => {
    if (!dia) return null;
    if (marcados.has(dia)) return "menstruada";
    if (previstos.has(dia)) return "prevista";
    if (ferteis.has(dia)) return "fertil";
    return null;
  };
  const irParaHoje = () =>
    listaRef.current?.scrollToIndex({ index: ANTES, animated: true });

  return (
    <View style={styles.tela}>
      {/* CABEÇALHO */}
      <LinearGradient
        colors={["#FFD3C7", "#FFE8D2"]}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <View style={styles.flor} pointerEvents="none">
          <Flor />
        </View>

        <View style={styles.headerLinha}>
          <TouchableOpacity
            style={styles.botaoRedondo}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={22} color={COR.vinho} />
          </TouchableOpacity>

          <Text style={styles.titulo}>Meu Ciclo</Text>

          <TouchableOpacity style={styles.botaoHoje} onPress={irParaHoje}>
            <Text style={styles.botaoHojeTexto}>Hoje</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.semana}>
          {LETRAS.map((l, i) => (
            <Text key={i} style={styles.semanaLetra}>
              {l}
            </Text>
          ))}
        </View>
      </LinearGradient>
      <FlatList
        ref={listaRef}
        data={meses}
        keyExtractor={(m) => m.id}
        initialScrollIndex={ANTES}
        getItemLayout={(_, index) => ({
          length: ITEM_H,
          offset: ITEM_H * index,
          index,
        })}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={{ height: ITEM_H }}>
            <Text style={styles.mesTitulo}>{item.titulo}</Text>

            {Array.from({ length: 6 }, (_, s) => (
              <View key={s} style={styles.linha}>
                {item.celulas.slice(s * 7, s * 7 + 7).map((dia, c) => (
                  <Dia
                    key={c}
                    dia={dia}
                    tipo={tipoDoDia(dia)}
                    ehHoje={dia === hoje}
                    aoTocar={aoTocarDia}
                  />
                ))}
              </View>
            ))}
          </View>
        )}
      />
      <View style={[styles.painel, { paddingBottom: insets.bottom + 14 }]}>
        <Text style={styles.painelTitulo}>
          {ciclo.proxima
            ? `Próxima menstruação: ${formatarBR(ciclo.proxima)}`
            : "Toque no primeiro dia da sua menstruação"}
        </Text>
        <Text style={styles.painelTexto}>
          {ciclo.proxima
            ? `Ciclo médio de ${ciclo.cicloMedio} dias · menstruação de ${ciclo.duracaoMedia} dias`
            : "O app marca a duração média e calcula as previsões."}
        </Text>

        <View style={styles.legenda}>
          <View style={styles.itemLegenda}>
            <View style={[styles.bolinha, { backgroundColor: COR.coral }]} />
            <Text style={styles.legendaTexto}>Menstruação</Text>
          </View>
          <View style={styles.itemLegenda}>
            <View
              style={[
                styles.bolinha,
                {
                  borderWidth: 2,
                  borderColor: COR.coral,
                  borderStyle: "dashed",
                },
              ]}
            />
            <Text style={styles.legendaTexto}>Previsão</Text>
          </View>
          <View style={styles.itemLegenda}>
            <View style={[styles.bolinha, { backgroundColor: COR.amarelo }]} />
            <Text style={styles.legendaTexto}>Fértil</Text>
          </View>
        </View>

        <Text style={styles.aviso}></Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: COR.fundo },

  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: "hidden",
    borderBottomWidth: 1,
    borderColor: COR.borda,
  },
  flor: { position: "absolute", right: -30, top: -20 },
  headerLinha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  botaoRedondo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFF5DF",
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
    color: COR.vermelho,
  },
  botaoHoje: {
    backgroundColor: "#FFF5DF",
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  botaoHojeTexto: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: COR.vinho,
  },
  semana: { flexDirection: "row" },
  semanaLetra: {
    flex: 1,
    textAlign: "center",
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: "#aa0303",
  },

  lista: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 20 },
  mesTitulo: {
    height: TITULO_H,
    lineHeight: TITULO_H,
    fontFamily: "Poppins_700Bold",
    fontSize: 17,
    color: COR.vinho,
  },
  linha: { flexDirection: "row", height: LINHA_H },
  celula: { flex: 1, alignItems: "center", justifyContent: "center" },
  quadrado: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  numero: {
    fontFamily: "Poppins_400Regular",
    fontSize: 15,
    color: "#5C3A21",
  },

  qMenstruada: { backgroundColor: COR.coral },
  nMenstruada: { color: "#FFFFFF", fontFamily: "Poppins_700Bold" },
  qPrevista: {
    borderWidth: 2,
    borderColor: COR.coral,
    borderStyle: "dashed",
  },
  nPrevista: { color: COR.vermelho, fontFamily: "Poppins_600SemiBold" },
  qFertil: { backgroundColor: COR.amarelo },
  nFertil: { color: COR.amareloTexto },
  qHoje: { borderWidth: 2, borderColor: COR.vermelho },
  nHoje: { color: COR.vermelho, fontFamily: "Poppins_700Bold" },

  painel: {
    backgroundColor: COR.branco,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: COR.borda,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  painelTitulo: {
    fontFamily: "Poppins_700Bold",
    fontSize: 15,
    color: COR.vermelho,
  },
  painelTexto: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: COR.vinho,
    marginTop: 2,
  },
  legenda: { flexDirection: "row", gap: 16, marginTop: 12 },
  itemLegenda: { flexDirection: "row", alignItems: "center", gap: 6 },
  bolinha: { width: 16, height: 16, borderRadius: 5 },
  legendaTexto: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: COR.vinho,
  },
  aviso: {
    fontFamily: "Poppins_400Regular",
    fontSize: 10,
    color: COR.vinhoClaro,
    marginTop: 10,
  },
});
