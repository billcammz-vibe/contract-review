import { describe, it, expect } from "vitest";

import { buildScorecard } from "../scorecard";
import { makePlaybookItem, makeRisk } from "./fixtures";

describe("buildScorecard", () => {
  it("counts risks by severity", () => {
    const { risk } = buildScorecard(
      [makeRisk("high"), makeRisk("high"), makeRisk("medium"), makeRisk("low")],
      [],
    );
    expect(risk).toEqual({ high: 2, medium: 1, low: 1, total: 4 });
  });

  it("scores a fully-compliant playbook at 100", () => {
    const { playbook } = buildScorecard(
      [],
      [makePlaybookItem("meets"), makePlaybookItem("meets")],
    );
    expect(playbook.score).toBe(100);
    expect(playbook).toMatchObject({ meets: 2, deviates: 0, missing: 0, total: 2 });
  });

  it("gives a deviation half credit", () => {
    // 1 meets (1.0) + 1 deviates (0.5) + 1 missing (0) over 3 items = 50.
    const { playbook } = buildScorecard(
      [],
      [makePlaybookItem("meets"), makePlaybookItem("deviates"), makePlaybookItem("missing")],
    );
    expect(playbook.score).toBe(50);
  });

  it("scores an all-missing playbook at 0", () => {
    const { playbook } = buildScorecard([], [makePlaybookItem("missing")]);
    expect(playbook.score).toBe(0);
  });

  it("treats an empty playbook as 100 (nothing to fail)", () => {
    const { playbook } = buildScorecard([], []);
    expect(playbook).toEqual({ meets: 0, deviates: 0, missing: 0, total: 0, score: 100 });
  });

  it("rounds the score to a whole number", () => {
    // 2 meets + 1 deviates = 2.5 / 3 = 83.33 -> 83.
    const { playbook } = buildScorecard(
      [],
      [makePlaybookItem("meets"), makePlaybookItem("meets"), makePlaybookItem("deviates")],
    );
    expect(playbook.score).toBe(83);
  });

  it("handles no risks and no playbook", () => {
    expect(buildScorecard([], [])).toEqual({
      risk: { high: 0, medium: 0, low: 0, total: 0 },
      playbook: { meets: 0, deviates: 0, missing: 0, total: 0, score: 100 },
    });
  });
});
