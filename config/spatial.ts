import rawData from "@/data/spatial_profile_data.json";

export type QuestionnaireKey = "QAS" | "QACO" | "QOS";
export type SpatialItemId = string;
export type SpatialAnswers = Record<QuestionnaireKey, Record<SpatialItemId, number | undefined>>;
export type BigFiveAnswers = Record<string, number | undefined>;
export type SubjectData = { identifier: string; gender: string; age: string; profession: string };
export type DeepDive = { observedData: string; direction: string; question: string; method: string };
export type RelationshipNotes = { convergences: string; divergences: string; hypotheses: string };
export type AnalysisData = { descriptions: Record<string, string>; relationship: string; relationshipNotes: RelationshipNotes; deepDive: DeepDive };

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
    descriptions: {},
    relationship: "",
    relationshipNotes: { convergences: "", divergences: "", hypotheses: "" },
    deepDive: { observedData: "", direction: "", question: "", method: "" },
  };
}
