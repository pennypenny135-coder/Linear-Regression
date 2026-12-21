import { describe, expect, it } from "vitest";
import {
  classifyCorrelation,
  formatEquation,
  linearRegression,
  parseData,
  predict,
} from "./regression";

function fit(text: string) {
  return linearRegression(parseData(text).points);
}

describe("linearRegression", () => {
  it("完美線性數據得出 m=2, b=1, R²=1, r=1", () => {
    const res = fit("1,3\n2,5\n3,7");
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.n).toBe(3);
    expect(res.slope).toBeCloseTo(2, 10);
    expect(res.intercept).toBeCloseTo(1, 10);
    expect(res.r2).toBeCloseTo(1, 10);
    expect(res.r).toBeCloseTo(1, 10);
    expect(res.strength.description).toBe("極強正相關");
    res.rows.forEach((row) => expect(row.residual).toBeCloseTo(0, 10));
    expect(predict(res, 10)).toBeCloseTo(21, 10);
  });

  it("負相關數據得出負斜率與負 r", () => {
    const res = fit("1,10\n2,8.1\n3,5.9\n4,4.2\n5,1.8");
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.slope).toBeLessThan(0);
    expect(res.r).toBeLessThan(0);
    expect(res.strength.direction).toBe("negative");
    expect(res.r2).toBeGreaterThan(0.95);
  });

  it("少於 2 組數據回傳錯誤", () => {
    const none = fit("");
    const one = fit("1,2");
    expect(none.ok).toBe(false);
    expect(one.ok).toBe(false);
    if (!one.ok) expect(one.code).toBe("TOO_FEW_POINTS");
  });

  it("所有 X 相同時回傳錯誤", () => {
    const res = fit("2,1\n2,5\n2,9");
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe("IDENTICAL_X");
  });

  it("殘差等於 y − ŷ，且總和約為 0", () => {
    const res = fit("1,2\n2,4.5\n3,5.5\n4,9");
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    const sum = res.rows.reduce((s, r) => s + r.residual, 0);
    expect(sum).toBeCloseTo(0, 10);
    for (const row of res.rows) {
      expect(row.residual).toBeCloseTo(row.y - row.predicted, 12);
    }
  });
});

describe("parseData", () => {
  it("支援逗號、空格、分號、Tab 並忽略空行", () => {
    const { points, issues } = parseData("1,2\n\n  3 4  \n5;6\n7\t8\r\n");
    expect(issues).toHaveLength(0);
    expect(points.map((p) => [p.x, p.y])).toEqual([
      [1, 2],
      [3, 4],
      [5, 6],
      [7, 8],
    ]);
  });

  it("無法解析嘅行會回報行號", () => {
    const { points, issues } = parseData("1,2\nabc,3\n4\n5,6");
    expect(points).toHaveLength(2);
    expect(issues.map((i) => i.line)).toEqual([2, 3]);
  });
});

describe("format / classify", () => {
  it("負截距顯示為 -", () => {
    expect(formatEquation(2.15, 1.03)).toBe("y = 2.1500x + 1.0300");
    expect(formatEquation(2, -3, 2)).toBe("y = 2.00x - 3.00");
  });

  it("相關性強度分類（繁體，預設）", () => {
    expect(classifyCorrelation(0.95).label).toBe("極強");
    expect(classifyCorrelation(-0.75).description).toBe("強負相關");
    expect(classifyCorrelation(0.5).label).toBe("中等");
    expect(classifyCorrelation(0.25).label).toBe("弱");
    expect(classifyCorrelation(0.05).direction).toBe("none");
  });

  it("相關性強度分類（英文）", () => {
    expect(classifyCorrelation(0.95, "en").label).toBe("Very strong");
    expect(classifyCorrelation(-0.75, "en").description).toBe("Strong negative correlation");
    expect(classifyCorrelation(0.05, "en").label).toBe("Very weak / none");
  });
});

describe("bilingual engine messages", () => {
  it("英文錯誤訊息", () => {
    const none = linearRegression(parseData("", "en").points, "en");
    expect(none.ok).toBe(false);
    if (!none.ok) expect(none.message).toMatch(/At least 2 valid data points/);

    const sameX = linearRegression(parseData("2,1\n2,5\n2,9", "en").points, "en");
    expect(sameX.ok).toBe(false);
    if (!sameX.ok) expect(sameX.message).toMatch(/All X values are identical/);
  });

  it("英文解析錯誤", () => {
    const { issues } = parseData("1,2\nabc,3\n4", "en");
    expect(issues.map((i) => i.message)).toEqual([
      "Contains an unrecognized number",
      "Expected exactly two values (X and Y), but found 1",
    ]);
  });

  it("英文模式的數值結果與中文一致", () => {
    const zhModel = linearRegression(parseData("1,3\n2,5\n3,7").points);
    const enModel = linearRegression(parseData("1,3\n2,5\n3,7", "en").points, "en");
    expect(zhModel.ok && enModel.ok).toBe(true);
    if (zhModel.ok && enModel.ok) {
      expect(enModel.slope).toBeCloseTo(zhModel.slope, 12);
      expect(enModel.intercept).toBeCloseTo(zhModel.intercept, 12);
      expect(enModel.r2).toBeCloseTo(zhModel.r2, 12);
    }
  });
});
