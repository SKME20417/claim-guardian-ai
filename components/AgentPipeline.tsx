"use client";

import { useState } from "react";
import { runAllAgents } from "@/lib/agents";
import { ClaimRecord } from "@/lib/sampleData";

const agents = [
  "Document Classification Agent",
  "Policy Terms Compliance Agent",
  "Claim Eligibility Verification Agent",
  "Endorsement & Renewal Validation Agent",
  "Fraud Detection & Risk Assessment Agent",
  "Final Decision & Claim Processing Agent"
];

export default function AgentPipeline({
  data,
  onProcessed
}: {
  data: ClaimRecord[];
  onProcessed: (d: ClaimRecord[]) => void;
}) {
  const [current, setCurrent] = useState<number | null>(null);

  if (!data.length) return null;

  const run = async () => {
    for (let i = 0; i < agents.length; i++) {
      setCurrent(i);
      await new Promise(r => setTimeout(r, 400));
    }
    onProcessed(runAllAgents(data));
    setCurrent(null);
  };

  return (
    <div className="exl-card p-4">
      <h2 className="font-semibold mb-3 text-[#002E5D]">
        Multi-Agent Execution Flow
      </h2>

      <ul className="space-y-2 text-sm">
        {agents.map((a, i) => (
          <li
            key={i}
            className={`p-2 rounded border ${
              current === i
                ? "bg-blue-50 border-blue-400"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            {a}
            {current === i && (
              <span className="ml-2 text-xs text-blue-600">
                Running...
              </span>
            )}
          </li>
        ))}
      </ul>

      <button
        onClick={run}
        className="mt-4 px-4 py-2 bg-[#005A9C] text-white rounded"
      >
        Execute Claim Guardian AI
      </button>
    </div>
  );
}
