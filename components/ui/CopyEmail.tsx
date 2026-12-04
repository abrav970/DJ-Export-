"use client";

import { useState } from "react";

/**
 * Copies an address to the clipboard.
 *
 * A mailto: link only works where the device has a mail app registered for it —
 * a phone usually does, a laptop often does not — so the address needs a way to
 * leave the page that does not depend on one.
 */
export const CopyEmail = ({ value }: { value: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API unavailable (insecure context, old browser): fall back.
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-2 inline-flex min-h-9 items-center text-[0.75rem] font-medium tracking-[0.18em] text-bronze-700 uppercase underline-offset-4 transition-colors hover:text-ink-900 hover:underline"
    >
      <span role="status" aria-live="polite">
        {copied ? "Address copied" : "Copy address"}
      </span>
    </button>
  );
};
