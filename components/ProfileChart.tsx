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

function proximityStyle(spatialZ: number, bigFiveZ: number) {
  const difference = Math.abs(spatialZ - bigFiveZ);
  const proximity = Math.max(0, 1 - difference / 3);
  const oppositeDirection = spatialZ * bigFiveZ < 0 && Math.abs(spatialZ) > 0.25 && Math.abs(bigFiveZ) > 0.25;
  return {
    backgroundColor: oppositeDirection
      ? `rgba(197, 109, 92, ${0.12 + Math.min(0.38, difference / 3 * 0.38)})`
      : `rgba(93, 140, 135, ${0.10 + proximity * 0.42})`,
    color: proximity > 0.52 ? "#244b47" : "#5b4b43",
  };
}

export function RelationshipChart({ spatial, bigFive }: { spatial: FactorResult[]; bigFive: FactorResult[] }) {
  return <div className="relationship-chart">
    <div className="chart-title">Mappa di prossimità dei punti z</div>
    <p className="relationship-intro">La matrice aiuta a individuare dove i punteggi standardizzati hanno una direzione e un livello simili. Non rappresenta una correlazione statistica: la relazione va verificata nel contesto e annotata manualmente.</p>
    <div className="relationship-table-wrap">
      <table className="relationship-table">
        <thead><tr><th>Fattori spaziali</th>{bigFive.map((result) => <th key={result.key}><span>{result.shortLabel}</span><small>{result.z.toFixed(2)}</small></th>)}</tr></thead>
        <tbody>{spatial.map((spatialResult) => <tr key={spatialResult.key}>
          <th><span>{spatialResult.shortLabel}</span><small>{spatialResult.z.toFixed(2)}</small></th>
          {bigFive.map((bigFiveResult) => <td key={`${spatialResult.key}-${bigFiveResult.key}`} style={proximityStyle(spatialResult.z, bigFiveResult.z)} title={`${spatialResult.label} · ${bigFiveResult.label}: differenza z ${(spatialResult.z - bigFiveResult.z).toFixed(2)}`}>
            {(spatialResult.z - bigFiveResult.z >= 0 ? "+" : "")}{(spatialResult.z - bigFiveResult.z).toFixed(2)}
          </td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <div className="relationship-legend"><span><i className="legend-swatch close" /> valori z più vicini</span><span><i className="legend-swatch opposite" /> direzioni opposte</span><span>cella = z spaziale − z Big Five</span></div>
  </div>;
}
