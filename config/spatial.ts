import rawData from "@/data/spatial_profile_data.json";

export type QuestionnaireKey = "QAS" | "QACO" | "QOS";
export type SpatialItemId = string;
export type SpatialAnswers = Record<QuestionnaireKey, Record<SpatialItemId, number | undefined>>;
export type BigFiveAnswers = Record<string, number | undefined>;
export type SubjectData = { identifier: string; gender: string; age: string; profession: string };
export type DeepDive = { observedData: string; direction: string; question: string; method: string };
export type RelationshipNotes = { convergences: string; divergences: string; hypotheses: string };
export type AnalysisData = { descriptions: Record<string, string>; relationship: string; relationshipNotes: RelationshipNotes; deepDive: DeepDive; presetVersion?: number };

export type DataItem = { id: string; label?: string; text: string; reverse: boolean; answer: number; moodle?: string; stem?: string };
export type DataFactor = { key: string; label: string; shortLabel: string; items: string[]; norm: { mean: number; sd: number } };
export type SpatialData = typeof rawData;
export const DATA = rawData as SpatialData;

export const questionnaireKeys: QuestionnaireKey[] = ["QAS", "QACO", "QOS"];

export function defaultSubject(): SubjectData { return { identifier: DATA.source.subject, gender: "", age: "", profession: "" }; }
export function defaultSpatialAnswers(): SpatialAnswers {
  return Object.fromEntries(questionnaireKeys.map((key) => [key, Object.fromEntries(DATA.questionnaires[key].items.map((item) => [item.id, item.answer]))])) as SpatialAnswers;
}
export function defaultBigFiveAnswers(): BigFiveAnswers {
  return Object.fromEntries(DATA.bigFive.items.map((item) => [item.id, item.answer]));
}
export function emptySpatialAnswers(): SpatialAnswers {
  return Object.fromEntries(questionnaireKeys.map((key) => [key, Object.fromEntries(DATA.questionnaires[key].items.map((item) => [item.id, undefined]))])) as SpatialAnswers;
}
export function emptyAnalysis(): AnalysisData {
  return {
    presetVersion: 3,
    descriptions: {
      QAS_ANX: "L. presenta un punteggio grezzo di 17 e un punto z pari a −0,48, corrispondente a un livello nella media. Le difficoltà riferite riguardano soprattutto il raggiungimento di luoghi non familiari e il ritrovamento della strada dopo essersi perso/a; risultano più semplici l’uscita da edifici complessi, l’orientamento nell’ipermercato e la localizzazione dell’auto in un grande parcheggio.",
      QACO_EXPLORE: "L. ottiene un punteggio grezzo di 29 e un punto z di 2,17, corrispondente a un livello molto alto. L. ritiene di poter tornare autonomamente in un luogo già visitato, pensa di riuscire a orientarsi con mappe o bussola, ama trovare strade nuove e riesce a rappresentarsi la posizione relativa di città diverse.",
      QACO_FAMILIAR: "L. presenta un punteggio grezzo di 9 e un punto z di −1,47, corrispondente a un livello moderatamente basso. L. riferisce poco disagio verso luoghi nuovi e poca paura di perdersi in una città nuova.",
      QOS_SODS: "L. ottiene un punteggio grezzo di 21 e un punto z di 1,03, corrispondente a un livello moderatamente alto. L. si descrive come una persona con un buon senso dell’orientamento e riferisce di utilizzare sia una rappresentazione dall’alto, simile a una mappa, sia una mappa mentale dello spazio.",
      QOS_SV: "L. presenta un punteggio grezzo di 18 e un punto z di 1,56, corrispondente a un livello molto alto. Le risposte indicano punteggi elevati sia per la rappresentazione dei percorsi sia per quella dei riferimenti visivi.",
      QOS_PC: "L. ottiene un punteggio grezzo di 8 e un punto z di 0,16, corrispondente a un livello nella media. L. individua facilmente i punti cardinali nella propria città, mentre lo fa con maggiore difficoltà in un ambiente naturale aperto e in un luogo aperto non familiare.",
    },
    relationship: "Il profilo spaziale combina un’esplorazione molto alta, una preferenza per il noto moderatamente bassa, un orientamento da moderatamente alto a molto alto e valori nella media per ansia spaziale e punti cardinali.\n\nL’Apertura mentale è nella media, ma gli item mostrano un profilo selettivo: gli item 5, 10, 15, 20, 25, 35 e 40 sono molto elevati per curiosità, originalità, immaginazione e interesse per le idee; gli item 30, 41 e 44 sono più bassi e riguardano gli interessi artistici e la sensibilità verso arte, musica e letteratura. La curiosità cognitiva sembra quindi più evidente dell’apertura estetica e può essere collegata, come ipotesi, alla disponibilità a esplorare ambienti nuovi.\n\nIl Nevroticismo è moderatamente basso. Gli item 14 e 19, relativi a tensione e preoccupazione, hanno valori relativamente più alti, mentre gli item relativi a tristezza e instabilità dell’umore hanno valori bassi. Il dato è compatibile con un’ansia spaziale più evidente in situazioni specifiche, come l’orientamento in ambienti nuovi o il recupero della strada dopo un errore.",
    relationshipNotes: {
      convergences: "Il piacere molto alto di esplorare, la curiosità cognitiva e la Coscienziosità molto alta sono coerenti con un orientamento attivo e organizzato. I punteggi elevati nel QOS indicano inoltre fiducia nelle proprie rappresentazioni spaziali.",
      divergences: "Il profilo separa tre elementi: esplorazione e rappresentazioni spaziali elevate, ansia e punti cardinali nella media. Il QAS segnala difficoltà circoscritte ai luoghi non familiari e al recupero della strada dopo un errore, mentre il QOS-PC varia tra città e ambienti aperti. I dati descrivono percezioni soggettive; la prestazione effettiva va verificata.",
      hypotheses: "Sarebbe utile verificare se L. possiede buone capacità spaziali effettive ma sperimenta una difficoltà situazionale quando deve orientarsi senza riferimenti conosciuti. Un’altra ipotesi è che L. utilizzi strategie diverse a seconda del contesto: mappe mentali e percorsi negli ambienti familiari, ma maggiore incertezza negli spazi aperti o dopo un errore di navigazione. I risultati dovrebbero quindi distinguere la qualità della rappresentazione spaziale dalla gestione dell’incertezza e dell’ansia.",
    },
    deepDive: {
      observedData: "L. ottiene i seguenti risultati: QAS 17, z −0,48; QACO Piacere di esplorare 29, z 2,17; QACO Piacere del noto 9, z −1,47; QOS SoD-S 21, z 1,03; QOS S-V 18, z 1,56; QOS PC 8, z 0,16. Nel QAS gli item 1 e 4 hanno risposta 4, mentre gli item 3, 5 e 6 hanno risposta 1. Nel QOS, gli item 2a, 2b, 2c e 4a hanno risposta 5; l’item 5 ha risposta 1 e l’item 6 risposta 5. Il profilo mostra quindi buone rappresentazioni spaziali riferite e una variabilità nell’uso dei punti cardinali e nella gestione di situazioni non familiari.",
      direction: "Capacità spaziali autoriferite e prestazione osservata → verificare l’effetto del contesto e della disponibilità di riferimenti.",
      question: "Ipotesi: se L. svolge un compito di navigazione in un ambiente nuovo senza mappa, mostrerà più esitazioni e più errori rispetto a un compito con riferimenti visivi o con una mappa; la prestazione nei compiti di rotazione mentale resterà relativamente alta.",
      method: "1. Mental Rotation Test (MRT) con accuratezza e tempi di risposta, integrato con eye-tracking per osservare l’esplorazione visiva e i punti di fissazione. → 2. Virtual Reality Navigation Task in un ambiente nuovo, prima senza mappa e poi con riferimenti, registrando errori, tempi, esitazioni e strategia egocentrica o allocentrica. → 3. Intervista semi-strutturata per chiarire uso del GPS, esperienze quotidiane e vissuti di ansia durante l’orientamento.",
    },
  };
}
