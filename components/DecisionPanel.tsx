import { ClaimRecord } from "@/lib/sampleData";

export default function DecisionPanel({ records }: { records: ClaimRecord[] }) {
  if (!records.length) return null;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-2">Final Claim Decisions</h2>
      <ul className="text-sm space-y-1">
        {records.map(r => (
          <li key={r.claim_id}>
            Claim {r.claim_id}: <strong>{r.final_decision}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
