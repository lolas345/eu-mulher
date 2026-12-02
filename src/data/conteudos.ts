import { Ionicons } from "@expo/vector-icons";
import { ImageSourcePropType } from "react-native";

export type Conteudo = {
  id: string;
  titulo: string;
  resumo: string;
  icone: keyof typeof Ionicons.glyphMap;
  cor: string;
  fundo: string;
  imagem?: ImageSourcePropType;
  texto: string[];
};

export const CONTEUDOS: Conteudo[] = [
  {
    id: "1",
    titulo: "Ciclo menstrual",
    resumo: "Entenda as 4 fases do seu ciclo.",
    icone: "water-outline",
    cor: "#8FA33A",
    fundo: "#EBF0D2",
    imagem: require("../assets/images/menstrua.jpg"),
    texto: [
      "Menstruação é a descamação da mucosa interna do útero, acompanhada de sangramento, que ocorre quando não há fecundação do óvulo durante o ciclo menstrual.",
      "O ciclo menstrual é dividido em quatro fases: menstruação, fase folicular, ovulação e fase lútea. Cada fase tem características próprias e influencia o corpo de diferentes maneiras. A duração do ciclo pode variar de pessoa para pessoa, mas geralmente é de cerca de 28 dias.",
      "Fase menstrual: marca o início do ciclo, quando o revestimento do útero é expelido do corpo. Essa etapa dura entre 3 e 7 dias. Durante esse período, é comum sentir sintomas como cólicas, fadiga e mudanças de humor. É importante manter uma boa higiene íntima e usar coletores ou absorventes adequados para evitar infecções.",
      "Fase folicular: começa no primeiro dia da menstruação e dura até a ovulação. Durante esse período, o corpo se prepara para liberar o óvulo, promovendo o desenvolvimento dos folículos ovarianos. Ocorrem mudanças hormonais — especialmente o aumento do estrogênio — que estimulam o espessamento do revestimento uterino. Além disso, essa é uma fase do ciclo menstrual que costuma influenciar positivamente o humor, aumentando a energia e a sensação de bem-estar.",
      "Ovulação: ocorre no meio do ciclo menstrual, geralmente por volta do 14º dia. É o momento em que um dos folículos ovarianos libera um óvulo maduro, podendo vir acompanhada de sinais como aumento da temperatura basal do corpo, muco cervical claro e elástico (semelhante à clara de ovo) e dor leve em um dos lados do abdômen.",
      "Fase lútea: acontece logo após a ovulação e dura cerca de 14 dias. É quando o corpo se prepara para a possível implantação de um óvulo fertilizado. Vale observar que o aumento do hormônio progesterona pode causar sintomas típicos da tensão pré-menstrual (TPM), como sensibilidade nos seios, inchaço e variações de humor. Se não houver fertilização, os níveis hormonais caem e o revestimento uterino começa a se descamar, iniciando um novo ciclo menstrual.",
    ],
  },
  {
    id: "2",
    titulo: "Métodos contraceptivos",
    resumo: "Conheça os métodos gratuitos do SUS.",
    icone: "shield-checkmark-outline",
    cor: "#8FA33A",
    fundo: "#EBF0D2",
    imagem: require("../assets/images/contracepcao.png"),
    texto: [
      "Os métodos contraceptivos evitam uma gravidez não planejada e garantem o direito ao planejamento reprodutivo. O Sistema Único de Saúde (SUS) oferece gratuitamente diversas opções nas Unidades Básicas de Saúde (UBS), incluindo preservativos internos e externos, pílulas anticoncepcionais, anticoncepcionais injetáveis (mensais e trimestrais), DIU de cobre, implante subdérmico e a pílula do dia seguinte (contracepção de emergência).",
      "A escolha do método ideal deve ser feita junto a um profissional de saúde, que avaliará seu histórico clínico, rotina e possíveis contraindicações. Vale lembrar que a chamada 'dupla proteção' — combinar um método hormonal ou o DIU com o uso da camisinha — é a estratégia mais completa, pois os preservativos são os únicos que também protegem contra infecções sexualmente transmissíveis.",
    ],
  },
  {
    id: "3",
    titulo: "Exames e prevenção",
    resumo: "Consultas, exames e atenção ao seu corpo.",
    icone: "heart-outline",
    cor: "#8FA33A",
    fundo: "#EBF0D2",
    imagem: require("../assets/images/prevencao.jpg"),
    texto: [
      "O câncer do colo do útero é causado pela infecção persistente por alguns tipos do vírus HPV, transmitido principalmente por via sexual. A prevenção envolve a vacinação gratuita contra o HPV (disponível no SUS para crianças e adolescentes de 9 a 14 anos e grupos prioritários), o uso de preservativos e o rastreamento periódico por meio do exame preventivo (Papanicolau) ou teste molecular de DNA-HPV, recomendado a partir dos 25 anos para quem já iniciou a vida sexual. Evitar o tabagismo também reduz o risco de alterações celulares.",
      "O câncer de mama é resultado da multiplicação desordenada de células anormais na mama e representa o tipo mais comum entre as mulheres no Brasil. Observar e apalpar as próprias mamas regularmente ajuda a notar sinais de alerta, como caroços fixos e indolores, alterações na pele (aspecto de casca de laranja), retração do mamilo ou saída espontânea de secreção. No SUS, a mamografia de rastreamento é ofertada a partir dos 40 anos mediante avaliação médica, sendo fortemente recomendada a cada dois anos entre os 50 e 69 anos.",
      "O câncer de ovário se desenvolve nos ovários ou nas trompas uterinas e costuma evoluir de forma silenciosa nas fases iniciais, podendo causar inchaço abdominal persistente, dor pélvica e alterações urinárias ou intestinais quando avança. Como não há um exame de rastreamento de rotina específico para a população geral, manter consultas ginecológicas regulares e relatar qualquer sintoma persistente ao médico são as melhores formas de cuidado.",
    ],
  },
  {
    id: "4",
    titulo: "Proteção contra ISTs",
    resumo: "Como se proteger de infecções sexualmente transmissíveis.",
    icone: "medkit-outline",
    cor: "#8FA33A",
    fundo: "#EBF0D2",
    imagem: require("../assets/images/hiv.webp"),
    texto: [
      "As Infecções Sexualmente Transmissíveis (ISTs) — como HIV, sífilis, hepatites virais (B e C), gonorreia, clamídia e HPV — são causadas por vírus, bactérias ou outros microrganismos. A transmissão ocorre principalmente pelo contato sexual (oral, vaginal ou anal) sem proteção com uma pessoa infectada, mas também pode acontecer da mãe para o bebê durante a gestação, o parto ou a amamentação (transmissão vertical), além do compartilhamento de seringas ou objetos perfurocortantes.",
      "Muitas ISTs não apresentam sintomas visíveis no início, o que facilita a transmissão silenciosa. O uso da camisinha (interna ou externa) em todas as relações sexuais é o método mais seguro e acessível de barreira. Além disso, o SUS disponibiliza gratuitamente vacinas contra a hepatite B e o HPV, testes rápidos com resultado sigiloso, tratamento completo e estratégias combinadas, como a Profilaxia Pré-Exposição (PrEP) e Pós-Exposição (PEP) ao HIV.",
    ],
  },
  {
    id: "5",
    titulo: "Saúde íntima",
    resumo: "Cuidados diários e prevenção de infecções.",
    icone: "flower-outline",
    cor: "#8FA33A",
    fundo: "#EBF0D2",
    imagem: require("../assets/images/prevencao.jpg"),
    texto: [
      "A região genital feminina possui um ecossistema próprio e naturalmente ácido, composto por bactérias benéficas (como os lactobacilos) que protegem o organismo contra microrganismos causadores de infecções, como a candidíase e a vaginose bacteriana. Por isso, a higiene diária deve se limitar à parte externa (vulva), utilizando apenas água corrente e sabonete neutro ou específico com pH adequado, sem perfumes ou corantes que possam causar alergias.",
      "Duchas vaginais internas nunca devem ser feitas sem orientação médica, pois removem a proteção natural da vagina e favorecem infecções. Outros hábitos essenciais incluem higienizar-se sempre de frente para trás após evacuar (evitando o contato de bactérias intestinais com a vulva), dar preferência a calcinhas de algodão que permitem a ventilação da pele, evitar roupas muito apertadas por longos períodos e procurar atendimento médico caso surja coceira, ardência, odor forte ou corrimento com cor alterada.",
    ],
  },
  {
    id: "6",
    titulo: "Cólicas e sintomas",
    resumo: "O que ajuda a aliviar o desconforto.",
    icone: "fitness-outline",
    cor: "#8FA33A",
    fundo: "#EBF0D2",
    imagem: require("../assets/images/colica.png"),
    texto: [
      "A cólica menstrual, chamada na medicina de dismenorreia, é uma dor na região pélvica ou no baixo ventre que pode irradiar para as costas e as coxas. Ela acontece porque, durante a menstruação, o útero produz substâncias chamadas prostaglandinas, que estimulam contrações musculares para ajudar a expelir o revestimento uterino. Quando essas substâncias são liberadas em excesso, as contrações ficam mais intensas e comprimem temporariamente os vasos sanguíneos locais, gerando dor.",
      "Medidas simples no dia a dia ajudam a aliviar o desconforto leve a moderado, como aplicar bolsas de água quente ou compressas mornas na região abdominal (o calor relaxa a musculatura e melhora a circulação), manter-se bem hidratada, priorizar uma alimentação leve e praticar atividades físicas regulares, que liberam endorfinas com efeito analgésico natural. No entanto, cólicas incapacitantes que impedem atividades cotidianas ou não melhoram com cuidados básicos exigem investigação médica para descartar condições como a endometriose.",
    ],
  },
  {
    id: "7",
    titulo: "Gravidez na adolescência",
    resumo: "Acolhimento emocional e rede de apoio.",
    icone: "people-outline",
    cor: "#8FA33A",
    fundo: "#EBF0D2",
    imagem: require("../assets/images/gravidez.jpg"),
    texto: [
      "A gestação na adolescência envolve desafios físicos, emocionais e sociais importantes, já que o corpo e a vida da jovem ainda estão em fase de desenvolvimento. Do ponto de vista da saúde, há maior risco de complicações como hipertensão gestacional, pré-eclâmpsia, anemia, infecções, parto prematuro e depressão pós-parto — riscos que se tornam ainda mais elevados em meninas menores de 14 anos. Além disso, a gestação precoce frequentemente impacta a continuidade dos estudos e a inserção futura no mercado de trabalho.",
      "Diante da confirmação ou suspeita de gravidez, o passo mais importante é buscar acolhimento sem medo de julgamentos. Procurar imediatamente uma Unidade Básica de Saúde permite iniciar o pré-natal gratuitamente pelo SUS, garantindo exames, acompanhamento médico e orientação psicológica para proteger a saúde da gestante e do bebê. Contar com pessoas de confiança, familiares e a rede de assistência social também fortalece o suporte emocional.",
      "É fundamental conhecer seus direitos: a adolescente gestante tem direito garantido por lei a continuar estudando (inclusive com regime de exercícios domiciliares durante a licença-maternidade) e ao atendimento integral e sigiloso nos serviços de saúde. Caso a jovem sinta que não tem condições emocionais ou financeiras de criar a criança após o nascimento, a legislação brasileira assegura o direito à entrega voluntária para adoção de forma legal, sigilosa e assistida pela Justiça da Infância e da Juventude, sem qualquer tipo de punição ou constrangimento.",
    ],
  },
];
