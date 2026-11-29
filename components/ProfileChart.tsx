"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { FactorResult } from "@/lib/scoring";

const spatialColors: Record<string, string> = { QAS: "#cf765f", QACO: "#6d9a93", QOS: "#426f69" };
const bigFiveColor = "#c29345";

function Chart({ results, title, mixed = false }: { results: FactorResult[]; title?: string; mixed?: boolean }) {
  const data = results.map((result) => ({ name: result.shortLabel, label: result.label, questionnaire: result.questionnaire, z: result.z, color: mixed && !result.questionnaireKey ? bigFiveColor : spatialColors[result.questionnaire] || bigFiveColor }));
  return <div className="chart-box">
    {title && <div className="chart-title">{title}</div>}
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={data} margin={{ top: 32, right: 18, left: -8, bottom: 14 }}>
        <CartesianGrid vertical={false} stroke="#e6ece9" />
        <XAxis dataKey="name" tick={{ fill: "#62706f", fontSize: 11, fontFamily: "DM Mono" }} axisLine={{ stroke: "#cfd9d6" }} tickLine={false} />
        <YAxis domain={[-3, 3]} ticks={[-3, -1.5, -1, 0, 1, 1.5, 3]} tick={{ fill: "#8a9596", fontSize: 11 }} axisLine={false} tickLine={false} />
        <ReferenceLine y={0} stroke="#a7b3b0" />
        <ReferenceLine y={1} stroke="#cfd9d6" strokeDasharray="3 4" />
        <ReferenceLine y={-1} stroke="#cfd9d6" strokeDasharray="3 4" />
        <ReferenceLine y={1.5} stroke="#d8b36b" strokeDasharray="4 4" />
        <ReferenceLine y={-1.5} stroke="#d8b36b" strokeDasharray="4 4" />
        <Tooltip cursor={{ fill: "#f2f6f4" }} formatter={(value: number) => [value.toFixed(2), "Punto z"]} labelFormatter={(key) => data.find((item) => item.name === key)?.label || key} />
        <Bar dataKey="z" radius={[4, 4, 0, 0]}>
          {data.map((item) => <Cell key={`${item.questionnaire}-${item.name}`} fill={item.color} />)}
          <LabelList dataKey="z" position="top" fill="#345f5b" fontSize={11} formatter={(value: number) => value.toFixed(2)} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
    <div className="chart-legend"><span><i className="legend-dot qas" /> QAS</span><span><i className="legend-dot qaco" /> QACO</span><span><i className="legend-dot qos" /> QOS</span>{mixed && <span><i className="legend-dot bfi" /> Big Five</span>}</div>
    <div className="note">Punto z arrotondato a due decimali · asse comune da −3 a +3 · linee di riferimento a 0, ±1 e ±1,5.</div>
  </div>;
}

export function SpatialChart({ results }: { results: FactorResult[] }) { return <Chart results={results} />; }
export function ComparisonChart({ results }: { results: FactorResult[] }) { return <Chart results={results} mixed title="Confronto tra questionari spaziali e Big Five" />; }

function zLabel(z: number) { return `${z >= 0 ? "+" : ""}${z.toFixed(2)}`; }

function DotPlotRow({ result, color }: { result: FactorResult; color: string }) {
  const position = `${((Math.max(-3, Math.min(3, result.z)) + 3) / 6) * 100}%`;
  return <div className="dotplot-row">
    <div className="dotplot-label"><b>{result.shortLabel}</b><span>{result.label}</span></div>
    <div className="dotplot-track" aria-label={`${result.label}: punto z ${zLabel(result.z)}, livello ${result.level}`}>
      <i className="dotplot-boundary boundary-neg15" /><i className="dotplot-boundary boundary-neg1" /><i className="dotplot-boundary boundary-zero" /><i className="dotplot-boundary boundary-pos1" /><i className="dotplot-boundary boundary-pos15" />
      <span className="dotplot-value" style={{ left: `clamp(2%, ${position}, 98%)`, color }}>{zLabel(result.z)}</span>
      <i className="dotplot-dot" style={{ left: `clamp(2%, ${position}, 98%)`, backgroundColor: color }} />
    </div>
  </div>;
}

export function RelationshipChart({ spatial, bigFive }: { spatial: FactorResult[]; bigFive: FactorResult[] }) {
  const groups = ["QAS", "QACO", "QOS"];
  return <div className="dotplot-chart">
    <div className="chart-title">Confronto tra questionari spaziali e Big Five</div>
    <p className="dotplot-intro">Punto z dei singoli fattori su una scala comune da −3 a +3. Le bande di sfondo corrispondono ai cinque livelli riportati nella tabella dei risultati.</p>
    <div className="dotplot-axis-spacer" /><div className="dotplot-axis"><span>−3</span><span>−1,5</span><span>−1</span><span>0</span><span>+1</span><span>+1,5</span><span>+3</span></div>
    {groups.map((group) => <section key={group} className="dotplot-group"><h4><i style={{ backgroundColor: spatialColors[group] }} />{group} · {group === "QAS" ? "Abilità spaziali" : group === "QACO" ? "Abilità di orientamento" : "Orientamento spaziale"}</h4>{spatial.filter((result) => result.questionnaire === group).map((result) => <DotPlotRow key={result.key} result={result} color={spatialColors[group]} />)}</section>)}
    <section className="dotplot-group dotplot-big-five"><h4><i style={{ backgroundColor: bigFiveColor }} />Big Five</h4>{bigFive.map((result) => <DotPlotRow key={result.key} result={result} color={bigFiveColor} />)}</section>
    <div className="dotplot-note">Le aree più chiare rappresentano rispettivamente: molto basso, basso, nella media, alto e molto alto. Il grafico descrive il profilo di questo soggetto e non costituisce una correlazione statistica tra questionari.</div>
  </div>;
}
