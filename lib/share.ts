import type { AnalysisData, BigFiveAnswers, SubjectData, SpatialAnswers } from "@/config/spatial";

export type SharePayload = { version: 1; subject: SubjectData; spatial: SpatialAnswers; bigFive?: BigFiveAnswers; city: string; analysis: AnalysisData; createdAt: string };

const encode = (bytes: Uint8Array) => { let value = ""; bytes.forEach((byte) => { value += String.fromCharCode(byte); }); return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, ""); };
const decode = (value: string) => Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4)), (char) => char.charCodeAt(0));
export function encodeSharePayload(payload: SharePayload) { return encode(new TextEncoder().encode(JSON.stringify(payload))); }
export function decodeSharePayload(value: string): SharePayload | null {
  try { const payload = JSON.parse(new TextDecoder().decode(decode(value))); return payload?.version === 1 && payload.subject && payload.spatial && payload.analysis ? payload : null; } catch { return null; }
}
