import { describe, expect, it } from "vitest";
import { DATA, defaultBigFiveAnswers, defaultSpatialAnswers } from "@/config/spatial";
import { calculateAllResults, calculateBigFiveResults, calculateSpatialResults, levelFor } from "@/lib/scoring";

describe("Spatial Profile Studio scoring", () => {
  it("reproduces all six spatial acceptance values", () => {
    const results = calculateSpatialResults(defaultSpatialAnswers());
    expect(results.map((result) => [result.key, result.score, result.z, result.level])).toEqual([
      ["QAS_ANX", 17, -0.48, "Nella media"], ["QACO_EXPLORE", 29, 2.17, "Molto alto"], ["QACO_FAMILIAR", 9, -1.47, "Moderatamente basso"],
      ["QOS_SODS", 21, 1.03, "Moderatamente alto"], ["QOS_SV", 18, 1.56, "Molto alto"], ["QOS_PC", 8, 0.16, "Nella media"],
    ]);
  });
  it("applies only BFI reverse scoring and keeps spatial reverse flags data-driven", () => {
    expect(DATA.questionnaires.QAS.items.every((item) => !item.reverse)).toBe(true);
    expect(DATA.questionnaires.QACO.items.every((item) => !item.reverse)).toBe(true);
    expect(DATA.questionnaires.QOS.items.every((item) => !item.reverse)).toBe(true);
    const results = calculateBigFiveResults(defaultBigFiveAnswers());
    expect(results.map((result) => [result.key, Number(result.score.toFixed(3)), result.z, result.level])).toEqual([
      ["BFI_E", 4.25, 1.32, "Moderatamente alto"], ["BFI_A", 4, 0.39, "Nella media"], ["BFI_C", 4.444, 1.5, "Molto alto"],
      ["BFI_N", 2.375, -1.07, "Moderatamente basso"], ["BFI_O", 4, 0.24, "Nella media"],
    ]);
  });
  it("uses the rounded z value for all five level boundaries", () => {
    expect(levelFor(-1.501).label).toBe("Molto basso");
    expect(levelFor(-1.494).label).toBe("Moderatamente basso");
    expect(levelFor(-0.994).label).toBe("Nella media");
    expect(levelFor(1.004).label).toBe("Moderatamente alto");
    expect(levelFor(1.496).label).toBe("Molto alto");
  });
  it("returns both groups from one calculation", () => {
    const all = calculateAllResults(defaultSpatialAnswers(), defaultBigFiveAnswers());
    expect(all.spatial).toHaveLength(6);
    expect(all.bigFive).toHaveLength(5);
  });
});
