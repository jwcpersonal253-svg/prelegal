import type { NdaFormData } from "./types";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatDate(isoDate: string): string {
  if (!isoDate) return "[Effective Date]";
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Clamps a term-length input to a positive integer, defaulting invalid values to 1. */
export function clampYears(value: number): number {
  const truncated = Math.trunc(value);
  return Number.isFinite(truncated) && truncated > 0 ? truncated : 1;
}

function pluralYears(years: number): string {
  return `${years} year${years === 1 ? "" : "s"}`;
}

export function describeMndaTerm(fields: NdaFormData): string {
  if (fields.mndaTermType === "continues") {
    return "the date this MNDA is terminated in accordance with its terms";
  }
  return `${pluralYears(clampYears(fields.mndaTermYears))} from the Effective Date`;
}

export function describeConfidentialityTerm(fields: NdaFormData): string {
  if (fields.confidentialityTermType === "perpetual") {
    return "in perpetuity";
  }
  return `${pluralYears(clampYears(fields.confidentialityTermYears))} from the Effective Date, but in the case of trade secrets until the Confidential Information is no longer considered a trade secret under applicable laws`;
}

const COVERPAGE_LINK_PATTERN = /<span class="coverpage_link">([^<]*)<\/span>/g;

/**
 * Replaces the `<span class="coverpage_link">Field Name</span>` tokens
 * embedded in the Standard Terms markdown-to-HTML output with the user's
 * actual entered values, so the legal text reads as a completed document.
 */
export function interpolateStandardTerms(
  templateHtml: string,
  fields: NdaFormData
): string {
  const replacements: Record<string, string> = {
    Purpose: escapeHtml(fields.purpose) || "[Purpose]",
    "Effective Date": formatDate(fields.effectiveDate),
    "MNDA Term": describeMndaTerm(fields),
    "Term of Confidentiality": describeConfidentialityTerm(fields),
    "Governing Law": escapeHtml(fields.governingLaw) || "[Governing Law]",
    Jurisdiction: escapeHtml(fields.jurisdiction) || "[Jurisdiction]",
  };

  return templateHtml.replace(COVERPAGE_LINK_PATTERN, (match, label) => {
    return replacements[label] ?? match;
  });
}

export function suggestedFileName(fields: NdaFormData): string {
  const party1 = fields.party1.company || fields.party1.name || "Party1";
  const party2 = fields.party2.company || fields.party2.name || "Party2";
  const sanitize = (value: string) =>
    value.trim().replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") ||
    "Party";
  return `Mutual-NDA-${sanitize(party1)}-${sanitize(party2)}`;
}
