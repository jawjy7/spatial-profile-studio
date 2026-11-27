import { DATA, type BigFiveAnswers, type DataFactor, type DataItem, type QuestionnaireKey, type SpatialAnswers } from "@/config/spatial";

export type ScoredItem = DataItem & { original: number; scored: number; outlier: boolean };
export type FactorResult = {
  key: string; questionnaire: string; questionnaireKey?: QuestionnaireKey; label: string; shortLabel: string;
  score: number; itemMean: number; count: number; normMean: number; normSd: number; zRaw: number; z: number;
  level: string; synonyms: string[]; items: ScoredItem[];
};

export function roundZ(value: number): number { return Number(value.toFixed(2)); }

export function levelFor(z: number) {
  const rounded = roundZ(z);
  const match = DATA.levels.find((level) => {
    const lower = level.min === null || (level.minInclusive ? rounded >= level.min : rounded > level.min);
    const upper = level.max === null || (level.maxInclusive ? rounded <= level.max : rounded < level.max);
    return lower && upper;
  });
  return match ?? DATA.levels[2];
}

export function isValidAnswer(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
}

export function missingSpatialItems(answers: SpatialAnswers): string[] {
  return (Object.keys(DATA.questionnaires) as QuestionnaireKey[]).flatMap((key) => DATA.questionnaires[key].items.filter((item) => !isValidAnswer(answers[key]?.[item.id], DATA.questionnaires[key].scale.min, DATA.questionnaires[key].scale.max)).map((item) => `${key}:${item.id}`));
}

function scoreItem(item: DataItem, original: number, min: number, max: number) {
  return item.reverse ? max + min - original : original;
}

function resultForFactor(factor: DataFactor, items: DataItem[], answers: Record<string, number | undefined>, min: number, max: number, questionnaire: string, questionnaireKey?: QuestionnaireKey, meanIsSum = true): FactorResult {
  const rawItems = factor.items.map((id) => {
    const item = items.find((candidate) => candidate.id === id);
    if (!item) throw new Error(`Item ${id} non trovato`);
    const original = answers[id];
    if (!isValidAnswer(original, min, max)) throw new Error(`Risposta mancante o non valida: ${id}`);
    return { item, original, scored: scoreItem(item, original, min, max) };
  });
  const sum = rawItems.reduce((total, entry) => total + entry.scored, 0);
  const itemMean = sum / rawItems.length;
  const score = meanIsSum ? sum : itemMean;
  const zRaw = (score - factor.norm.mean) / factor.norm.sd;
  const z = roundZ(zRaw);
  const level = levelFor(z);
  return {
    key: factor.key, questionnaire, questionnaireKey, label: factor.label, shortLabel: factor.shortLabel,
    score, itemMean, count: rawItems.length, normMean: factor.norm.mean, normSd: factor.norm.sd, zRaw, z,
    level: level.label, synonyms: level.synonyms,
    items: rawItems.map(({ item, original, scored }) => ({ ...item, original, scored, outlier: Math.abs(scored - itemMean) >= 2 })),
  };
}

export function calculateSpatialResults(answers: SpatialAnswers): FactorResult[] {
  const missing = missingSpatialItems(answers);
  if (missing.length) throw new Error(`Risposte mancanti o non valide: ${missing.join(", ")}`);
  return (Object.keys(DATA.questionnaires) as QuestionnaireKey[]).flatMap((key) => {
    const questionnaire = DATA.questionnaires[key];
    return questionnaire.factors.map((factor) => resultForFactor(factor, questionnaire.items, answers[key], questionnaire.scale.min, questionnaire.scale.max, key, key, true));
  });
}

export function calculateBigFiveResults(answers: BigFiveAnswers): FactorResult[] {
  const missing = DATA.bigFive.items.filter((item) => !isValidAnswer(answers[item.id], DATA.bigFive.scale.min, DATA.bigFive.scale.max));
  if (missing.length) throw new Error(`Risposte Big Five mancanti o non valide: ${missing.map((item) => item.id).join(", ")}`);
  return DATA.bigFive.dimensions.map((factor) => resultForFactor(factor, DATA.bigFive.items, answers, DATA.bigFive.scale.min, DATA.bigFive.scale.max, "BFI", undefined, false));
}

export function calculateAllResults(spatial: SpatialAnswers, bigFive: BigFiveAnswers) {
  return { spatial: calculateSpatialResults(spatial), bigFive: calculateBigFiveResults(bigFive) };
}
