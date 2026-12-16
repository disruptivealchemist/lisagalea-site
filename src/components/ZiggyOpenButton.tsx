"use client";

export function ZiggyOpenButton({label = "Say hello to ZiggyZap"}: {label?: string}) {
  return <button type="button" className="btn btn-filled" aria-haspopup="dialog"
    onClick={e => window.dispatchEvent(new CustomEvent("ziggy:modal", {detail:e.currentTarget}))}>
    {label}
  </button>;
}
