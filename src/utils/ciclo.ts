export const STORAGE_KEY = "@projeto:periodo";

export const fmt = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
};

export const addDays = (s: string, n: number) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return fmt(d);
};

export const diffDays = (a: string, b: string) =>
  Math.round((parse(b).getTime() - parse(a).getTime()) / 86400000);

export const formatarBR = (s: string) => s.split("-").reverse().join("/");

const mediaOu = (arr: number[], padrao: number) =>
  arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : padrao;

// Em que dia da menstruação a pessoa está (1, 2, 3...) ou null se hoje não está marcado
export function diaDaMenstruacao(dias: string[], hoje: string): number | null {
  const set = new Set(dias);
  if (!set.has(hoje)) return null;
  let n = 1;
  while (set.has(addDays(hoje, -n))) n++;
  return n;
}

export function calcularCiclo(dias: string[]) {
  const ordenados = [...dias].sort();
  const set = new Set(ordenados);

  const inicios = ordenados.filter((d) => !set.has(addDays(d, -1)));

  const duracoes = inicios.map((ini) => {
    let n = 1;
    while (set.has(addDays(ini, n))) n++;
    return n;
  });

  const ciclos: number[] = [];
  for (let i = 1; i < inicios.length; i++) {
    const c = diffDays(inicios[i - 1], inicios[i]);
    if (c >= 15 && c <= 60) ciclos.push(c);
  }

  const cicloMedio = mediaOu(ciclos, 28);
  const duracaoMedia = mediaOu(duracoes, 5);

  if (!inicios.length) {
    return {
      cicloMedio,
      duracaoMedia,
      previstos: [] as string[],
      fertil: [] as string[],
      proxima: null as string | null,
    };
  }

  const hoje = fmt(new Date());
  let proxima = addDays(inicios[inicios.length - 1], cicloMedio);
  while (proxima < hoje) proxima = addDays(proxima, cicloMedio);

  const previstos = Array.from({ length: duracaoMedia }, (_, i) =>
    addDays(proxima, i),
  );
  const ovulacao = addDays(proxima, -14);
  const fertil = Array.from({ length: 7 }, (_, i) => addDays(ovulacao, i - 5));

  return {
    cicloMedio,
    duracaoMedia,
    previstos,
    fertil,
    proxima: proxima as string | null,
  };
}
