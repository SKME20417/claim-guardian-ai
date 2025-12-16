"use client";

import { useState } from "react";
import Header from "@/components/Header";
import DataLoader from "@/components/DataLoader";
import AgentPipeline from "@/components/AgentPipeline";
import ClaimsTable from "@/components/ClaimsTable";
import DecisionPanel from "@/components/DecisionPanel";
import MetricsPanel from "@/components/MetricsPanel";
import { ClaimRecord } from "@/lib/sampleData";

export default function Home() {
  const [data, setData] = useState<ClaimRecord[]>([]);
  const [processed, setProcessed] = useState<ClaimRecord[]>([]);

  return (
    <div>
      <Header />
      <main className="p-6 space-y-6">
        <DataLoader onLoad={setData} />
        <MetricsPanel records={processed.length ? processed : data} />
        <AgentPipeline data={data} onProcessed={setProcessed} />
        <ClaimsTable records={processed.length ? processed : data} />
        <DecisionPanel records={processed} />
      </main>
    </div>
  );
}
