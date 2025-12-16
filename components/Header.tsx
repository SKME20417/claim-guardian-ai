export default function Header() {
  return (
    <header className="bg-[#002E5D] text-white px-6 py-4 flex items-center justify-between shadow">
      <div className="flex items-center gap-4">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/12/EXL_Service_logo.png"
          alt="EXL Logo"
          className="h-8 bg-white p-1 rounded"
        />
        <div>
          <h1 className="text-xl font-semibold">
            Claim Guardian AI
          </h1>
          <p className="text-xs text-slate-200">
            Automated Policy Servicing & Claims Validation
          </p>
        </div>
      </div>

      <span className="text-sm bg-[#005A9C] px-3 py-1 rounded">
        Enterprise AI Prototype
      </span>
    </header>
  );
}
