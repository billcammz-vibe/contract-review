import { describe, it, expect } from "vitest";

import { toJsonString, toMarkdownSummary } from "../export";
import { makeAnalysis, makeRisk } from "./fixtures";

describe("toJsonString", () => {
  it("round-trips to an equal object", () => {
    const analysis = makeAnalysis();
    expect(JSON.parse(toJsonString(analysis))).toEqual(analysis);
  });

  it("is pretty-printed", () => {
    expect(toJsonString(makeAnalysis())).toContain("\n  ");
  });
});

describe("toMarkdownSummary", () => {
  it("includes the file name in the title", () => {
    const md = toMarkdownSummary(makeAnalysis());
    expect(md).toContain("# Contract Review — example.docx");
  });

  it("renders the scorecard line with the playbook score", () => {
    const md = toMarkdownSummary(makeAnalysis());
    expect(md).toContain("Playbook: 50/100");
  });

  it("orders risks high → medium → low regardless of input order", () => {
    const analysis = makeAnalysis({
      risks: [makeRisk("low"), makeRisk("high"), makeRisk("medium")],
    });
    const md = toMarkdownSummary(analysis);
    const highPos = md.indexOf("[HIGH]");
    const medPos = md.indexOf("[MEDIUM]");
    const lowPos = md.indexOf("[LOW]");
    expect(highPos).toBeGreaterThan(-1);
    expect(highPos).toBeLessThan(medPos);
    expect(medPos).toBeLessThan(lowPos);
  });

  it("states when no risks were flagged", () => {
    const md = toMarkdownSummary(makeAnalysis({ risks: [] }));
    expect(md).toContain("_No risks flagged._");
  });
});
