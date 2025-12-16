"use client";

import Papa from "papaparse";
import { sampleClaims, ClaimRecord } from "@/lib/sampleData";

export default function DataLoader({ onLoad }: { onLoad: (d: ClaimRecord[]) => void }) {
  const upload = (file: File) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: r => onLoad(r.data as ClaimRecord[])
    });
  };

  return (
    <div className="bg-white p-4 rounded shadow flex gap-4">
      <button onClick={() => onLoad(sampleClaims)} className="px-4 py-2 bg-blue-600 text-white rounded">
        Load Sample Data
      </button>

      <label className="px-4 py-2 bg-slate-700 text-white rounded cursor-pointer">
        Upload CSV
        <input type="file" accept=".csv" hidden onChange={e => upload(e.target.files![0])} />
      </label>

      <a href="/claim_template.csv" download className="px-4 py-2 bg-green-600 text-white rounded">
        Download CSV Template
      </a>
    </div>
  );
}
