export function getBrandHex(shade: string) {
  if (typeof window === "undefined") {
    // Return a default or placeholder color for SSR
    return "#000000"; // Or some other sensible default
  }
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue(`--brand-${shade}`);
    // It might return an empty string if the variable is not set yet.
    // We can either wait or return a fallback.
    return v.trim() || ""; // Returning empty and letting the component handle it might be intended.
  } catch (e) {
    console.error("Could not get brand hex", e);
    return "";
  }
}

export function brandVar(shade: string) {
  return `var(--brand-${shade})`;
}
