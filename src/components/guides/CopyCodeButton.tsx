"use client";

import React, { useState } from "react";

export function CopyCodeButton({ code }: { code: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copyCode = async () => {
    if (!navigator.clipboard) {
      setStatus("failed");
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => void copyCode()}
        className="rounded border border-slate-500 px-3 py-1.5 text-body-sm font-semibold text-slate-100 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Copia il comando negli appunti"
      >
        Copia
      </button>
      <span className="text-body-sm text-slate-200" role="status" aria-live="polite">
        {status === "copied" && "Comando copiato."}
        {status === "failed" && "Copia non riuscita: seleziona il testo del comando."}
      </span>
    </div>
  );
}
