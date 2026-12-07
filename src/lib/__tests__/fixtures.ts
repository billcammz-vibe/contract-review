import type {
  AnalysedClause,
  AnalysedPlaybookItem,
  AnalysedRisk,
  ContractAnalysis,
} from "../schema";
import type { Severity, PlaybookStatus } from "../schema/enums";

/** Minimal, fully-typed fixture factories for the pure-logic unit tests. */

export function makeRisk(severity: Severity, overrides: Partial<AnalysedRisk> = {}): AnalysedRisk {
  return {
    id: `risk-${severity}`,
    clauseType: "liability_cap",
    title: `${severity} risk`,
    severity,
    issueType: "one_sided",
    explanation: "Example explanation.",
    evidence: null,
    suggestedFix: null,
    ...overrides,
  };
}

export function makePlaybookItem(
  status: PlaybookStatus,
  overrides: Partial<AnalysedPlaybookItem> = {},
): AnalysedPlaybookItem {
  return {
    playbookItemId: `pb-${status}`,
    clauseType: "liability_cap",
    title: `${status} item`,
    status,
    preferredPosition: "Preferred position.",
    contractPosition: status === "missing" ? null : "Contract position.",
    explanation: "Example assessment.",
    severity: "medium",
    evidence: null,
    ...overrides,
  };
}

export function makeAnalysis(overrides: Partial<ContractAnalysis> = {}): ContractAnalysis {
  const clauses: AnalysedClause[] = [
    {
      clauseType: "liability_cap",
      status: "found",
      plainSummary: "Liability is capped at fees paid.",
      value: null,
      evidence: [],
    },
  ];
  return {
    schemaVersion: "1.0",
    meta: {
      fileName: "example.docx",
      fileType: "docx",
      pageCount: null,
      wordCount: 1200,
      model: "claude-sonnet-5",
      analyzedAt: "2026-01-01T00:00:00.000Z",
      durationMs: 1234,
    },
    documentSummary: "A sample agreement.",
    clauses,
    risks: [makeRisk("high"), makeRisk("low")],
    playbook: [makePlaybookItem("meets"), makePlaybookItem("missing")],
    scorecard: {
      risk: { high: 1, medium: 0, low: 1, total: 2 },
      playbook: { meets: 1, deviates: 0, missing: 1, total: 2, score: 50 },
    },
    ...overrides,
  };
}
