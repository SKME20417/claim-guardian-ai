export interface ClaimRecord {
  claim_id: string;
  policy_id: string;
  policy_status: string;
  claim_type: string;
  claim_amount: number;
  coverage_limit: number;
  endorsement_active: string;
  renewal_valid: string;
  covered: string;
  fraud_risk?: string;
  final_decision?: string;
}

export const sampleClaims: ClaimRecord[] = Array.from({ length: 30 }).map((_, i) => ({
  claim_id: `CLM-${1000 + i}`,
  policy_id: `POL-${2000 + i}`,
  policy_status: i % 5 === 0 ? "Expired" : "Active",
  claim_type: ["Accident", "Theft", "Fire"][i % 3],
  claim_amount: 5000 + i * 400,
  coverage_limit: 10000,
  endorsement_active: "Yes",
  renewal_valid: "Yes",
  covered: i % 4 === 0 ? "No" : "Yes"
}));
