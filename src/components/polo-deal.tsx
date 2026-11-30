import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { formatMoney, POLO_EACH, POLO_PAIR, shopQuery } from "@/data/catalog";

const KEY = "jis-polo-deal";

export function PoloDeal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      setOpen(sessionStorage.getItem(KEY) !== "off");
    } catch {
      setOpen(true);
    }
  }, []);

  if (!open) return null;

  return (
    <div className="polo-deal fixed bottom-4 left-1/2 z-30 w-[min(24rem,calc(100%-2rem))] -translate-x-1/2 border border-line bg-bone px-4 py-3 shadow-none">
      <button
        type="button"
        className="absolute right-2 top-2 text-xs uppercase tracking-widest text-muted"
        onClick={() => {
          setOpen(false);
          try {
            sessionStorage.setItem(KEY, "off");
          } catch {
            // The note can come back next visit.
          }
        }}
      >
        Close
      </button>
      <p className="text-xs uppercase tracking-widest text-brass">Polo deal</p>
      <p className="mt-1 pr-10 text-sm">
        Barcelona polos {formatMoney(POLO_EACH)} each. Two for {formatMoney(POLO_PAIR)}.
      </p>
      <Link to="/shop" search={shopQuery("polos")} className="mt-2 inline-block text-sm underline">
        See the polos
      </Link>
    </div>
  );
}
