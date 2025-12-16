import { ClaimRecord } from "./sampleData";

export function runAllAgents(data: ClaimRecord[]): ClaimRecord[] {
  return data.map(d => {
    let risk = d.claim_amount > d.coverage_limit ? "High" : "Low";
    let eligible = d.policy_status === "Active" && d.covered === "Yes";
    let decision =
      risk === "High" ? "Escalated" : eligible ? "Approved" : "Rejected";

    return {
      ...d,
      fraud_risk: risk,
      final_decision: decision
    };
  });
}
