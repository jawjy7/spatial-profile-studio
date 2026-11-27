"use client";

import React from "react";
import { Document, Line, Page, Rect, Svg, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { AnalysisData, SubjectData } from "@/config/spatial";
import type { FactorResult } from "@/lib/scoring";

const s = StyleSheet.create({
  page: { padding: 34, fontSize: 8.5, color: "#1d2528", fontFamily: "Helvetica" },
  title: { fontSize: 21, marginBottom: 4, color: "#376d68" }, sub: { fontSize: 9, color: "#6f7a7d", marginBottom: 12 },
  section: { marginTop: 14, marginBottom: 6, fontSize: 12, color: "#376d68" }, subSection: { marginTop: 8, marginBottom: 3, fontSize: 9.5, color: "#376d68" },
  table: { display: "flex", width: "100%", borderTop: "1pt solid #d9dfe0", borderLeft: "1pt solid #d9dfe0" }, row: { flexDirection: "row" }, cell: { padding: 4, borderRight: "1pt solid #d9dfe0", borderBottom: "1pt solid #d9dfe0", flex: 1 }, head: { backgroundColor: "#edf4f1", color: "#376d68", fontSize: 7.5 },
  p: { lineHeight: 1.25, marginBottom: 4 }, small: { color: "#6f7a7d", fontSize: 7.5, lineHeight: 1.25 }, chart: { marginTop: 5, padding: 8, border: "1pt solid #d9dfe0" }, warning: { marginTop: 14, padding: 8, backgroundColor: "#fff0ee", borderLeft: "3pt solid #c56d5c" }, warningText: { color: "#a54d42", fontSize: 7.5, lineHeight: 1.35 }, block: { marginBottom: 6 }, deep: { marginBottom: 8 }, deepLabel: { fontSize: 7.5, color: "#376d68", marginBottom: 1 },
});

const spatialColors: Record<string, string> = { QAS: "#cf765f", QACO: "#6d9a93", QOS: "#426f69" };

function ChartSvg({ results }: { results: FactorResult[] }) {
  const width = 510, height = 190, left = 36, right = 14, top = 16, bottom = 32, plotH = height - top - bottom, zeroY = top + plotH / 2;
  const xStep = (width - left - right) / results.length;
  const y = (z: number) => top + ((3 - z) / 6) * plotH;
  return <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
    {[0, 1, -1, 1.5, -1.5].map((v) => <Line key={v} x1={left} x2={width - right} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#a7b3b0" : v === 1.5 || v === -1.5 ? "#d8b36b" : "#e4e9e7"} strokeDasharray={v === 0 ? undefined : "4 4"} strokeWidth={v === 0 ? 1 : 0.7} />)}
    {results.map((result, index) => { const x = left + xStep * index + xStep / 2 - 13; const yValue = y(result.z); const barY = Math.min(zeroY, yValue); const barH = Math.max(1, Math.abs(zeroY - yValue)); const fill = result.questionnaireKey ? spatialColors[result.questionnaire] : "#c29345"; return [<Rect key={`${result.key}-bar`} x={x} y={barY} width={26} height={barH} fill={fill} />, <Text key={`${result.key}-value`} x={x - 4} y={result.z >= 0 ? barY - 4 : barY + barH + 12} style={{ fontSize: 7 }}>{result.z.toFixed(2)}</Text>, <Text key={`${result.key}-label`} x={x - 2} y={height - 10} style={{ fontSize: 7 }}>{result.shortLabel}</Text>]; })}
    {[-3, -1.5, 0, 1.5, 3].map((v) => <Text key={v} x={4} y={y(v) + 3} style={{ fontSize: 7 }}>{v}</Text>)}
  </Svg>;
}

function ResultsTable({ results }: { results: FactorResult[] }) {
  return <View style={s.table}><View style={[s.row, s.head]}>{["Questionario", "Fattore", "Punteggio", "M", "DS", "Punto z", "Livello"].map((label) => <Text key={label} style={s.cell}>{label}</Text>)}</View>{results.map((result) => <View style={s.row} key={result.key}><Text style={s.cell}>{result.questionnaire}</Text><Text style={s.cell}>{result.label}</Text><Text style={s.cell}>{result.questionnaireKey ? result.score.toFixed(0) : result.score.toFixed(2)}</Text><Text style={s.cell}>{result.normMean}</Text><Text style={s.cell}>{result.normSd}</Text><Text style={s.cell}>{result.z.toFixed(2)}</Text><Text style={s.cell}>{result.level}</Text></View>)}</View>;
}

function ManualText({ value }: { value: string }) { return value.trim() ? <Text style={s.p}>{value}</Text> : null; }

export function ReportDocument({ subject, spatial, bigFive, analysis, city, date }: { subject: SubjectData; spatial: FactorResult[]; bigFive: FactorResult[]; analysis: AnalysisData; city: string; date: string }) {
  const all = [...spatial, ...bigFive];
  const spatialGroups = ["QAS", "QACO", "QOS"];
  const described = spatial.filter((result) => analysis.descriptions[result.key]?.trim());
  const hasDeep = Object.values(analysis.deepDive).some((value) => value.trim());
  return <Document title="Spatial Profile Studio · Report">
    <Page size="A4" style={s.page}>
      <Text style={s.title}>Profilo delle competenze spaziali</Text><Text style={s.sub}>Spatial Profile Studio · {date}</Text>
      <Text style={s.section}>1. Dati generali</Text><Text style={s.p}>Soggetto/partecipante: {subject.identifier || "L."}{subject.gender ? ` · Genere: ${subject.gender}` : ""}{subject.age ? ` · Età: ${subject.age}` : ""}{subject.profession ? ` · Professione: ${subject.profession}` : ""}{city ? ` · Città considerata: ${city}` : ""}</Text>
      <Text style={s.section}>2. Risultati quantitativi</Text><ResultsTable results={all} />
      <Text style={s.section}>3. Profilo dei questionari spaziali</Text><View style={s.chart}><ChartSvg results={spatial} /><Text style={s.small}>I punteggi sono punti z calcolati rispetto al campione normativo di 20-29 anni.</Text></View>
      {described.length > 0 && <><Text style={s.section}>4. Descrizione del profilo</Text>{spatialGroups.map((group) => { const groupResults = described.filter((result) => result.questionnaire === group); return groupResults.length ? <View key={group} style={s.block}><Text style={s.subSection}>{group}</Text>{groupResults.map((result) => <View key={result.key}><Text style={s.p}>{result.label} · punteggio {result.score.toFixed(0)} · z {result.z.toFixed(2)} · {result.level}</Text><ManualText value={analysis.descriptions[result.key] || ""} /></View>)}</View> : null; })}</>}
      <Text style={s.section}>5. Relazione tra questionari spaziali e Big Five</Text><Text style={s.subSection}>Risultati Big Five</Text><ResultsTable results={bigFive} /><View style={s.chart}><ChartSvg results={all} /><Text style={s.small}>Confronto dei punti z dei sei fattori spaziali e delle cinque dimensioni Big Five.</Text></View><ManualText value={analysis.relationship} />
      {hasDeep && <><Text style={s.section}>6. Approfondimenti e strumenti proposti</Text><Text style={s.subSection}>Dati osservati</Text><ManualText value={analysis.deepDive.observedData} /><Text style={s.subSection}>Direzione di indagine</Text><ManualText value={analysis.deepDive.direction} /><Text style={s.subSection}>Domanda specifica</Text><ManualText value={analysis.deepDive.question} /><Text style={s.subSection}>Metodo adeguato e motivazione</Text><ManualText value={analysis.deepDive.method} /></>}
      <View style={s.warning}><Text style={s.warningText}>NOTA METODOLOGICA — I risultati non costituiscono una diagnosi clinica. L. è un soggetto/partecipante di un’attività didattica. I punteggi standard sono calcolati rispetto al campione normativo di 20-29 anni (De Beni et al., 2014) per i questionari spaziali e rispetto ai valori normativi forniti dal corso per il Big Five. I risultati devono essere interpretati considerando il contesto, i limiti dello strumento e ulteriori informazioni.</Text></View>
    </Page>
  </Document>;
}
