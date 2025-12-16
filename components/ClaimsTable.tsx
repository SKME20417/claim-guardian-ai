import { ClaimRecord } from "@/lib/sampleData";

export default function ClaimsTable({ records }: { records: ClaimRecord[] }) {
  if (!records.length) return null;

  return (
    <div className="exl-card p-4 overflow-auto">
      <h2 className="font-semibold mb-3 text-[#002E5D]">
        Claims Overview
      </h2>

      <table className="min-w-full text-sm">
        <thead className="bg-slate-200">
          <tr>
            <th className="px-2 py-1">Claim ID</th>
            <th className="px-2 py-1">Policy</th>
            <th className="px-2 py-1">Type</th>
            <th className="px-2 py-1">Amount</th>
            <th className="px-2 py-1">Decision</th>
          </tr>
        </thead>
        <tbody>
          {records.slice(0, 10).map(r => (
            <tr key={r.claim_id} className="border-t">
              <td className="px-2 py-1">{r.claim_id}</td>
              <td className="px-2 py-1">{r.policy_id}</td>
              <td className="px-2 py-1">{r.claim_type}</td>
              <td className="px-2 py-1">₹{r.claim_amount}</td>
              <td className="px-2 py-1">
                {r.final_decision === "Approved" && (
                  <span className="exl-badge-approved">Approved</span>
                )}
                {r.final_decision === "Rejected" && (
                  <span className="exl-badge-rejected">Rejected</span>
                )}
                {r.final_decision === "Escalated" && (
                  <span className="exl-badge-escalated">Escalated</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-xs mt-2 text-slate-500">
        Showing 10 of {records.length} records
      </p>
    </div>
  );
}
