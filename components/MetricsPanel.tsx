import { ClaimRecord } from "@/lib/sampleData";

export default function MetricsPanel({ records }: { records: ClaimRecord[] }) {
  if (!records.length) return null;

  const approved = records.filter(r => r.final_decision === "Approved").length;
  const rejected = records.filter(r => r.final_decision === "Rejected").length;
  const escalated = records.filter(r => r.final_decision === "Escalated").length;

  return (
    <div className="grid grid-cols-3 gap-4">
      <Metric title="Approved" value={approved} />
      <Metric title="Rejected" value={rejected} />
      <Metric title="Escalated" value={escalated} />
    </div>
  );
}

function Metric({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-white p-4 rounded shadow text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-slate-600">{title}</div>
    </div>
  );
}
