"use client";

import { useEffect } from "react";
import { faPrint } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";

export function PrintButton() {
  useEffect(() => {
    if (sessionStorage.getItem("atelier-print") !== "1") return;
    const id = window.setTimeout(() => {
      sessionStorage.removeItem("atelier-print");
      window.print();
    }, 400);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <button type="button" className="btn btn-accent no-print" onClick={() => window.print()}>
      Export / Print PDF <Icon icon={faPrint} size={14} />
    </button>
  );
}
