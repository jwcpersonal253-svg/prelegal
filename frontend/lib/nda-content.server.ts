import "server-only";
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/**
 * Reads templates/Mutual-NDA.md from the repo root and converts it to HTML,
 * keeping templates/ as the single source of truth for the legal text
 * instead of forking a duplicate copy into the frontend app. The
 * `coverpage_link` tokens are left intact for client-side interpolation.
 */
export function loadStandardTermsTemplateHtml(): string {
  const templatePath = path.join(
    process.cwd(),
    "..",
    "templates",
    "Mutual-NDA.md"
  );
  const raw = fs.readFileSync(templatePath, "utf-8");

  // Drop the leading "# Standard Terms" heading; the preview supplies its
  // own document heading and section labels.
  const withoutHeading = raw.replace(/^#\s*Standard Terms\s*\n+/, "");

  return marked.parse(withoutHeading, { async: false }) as string;
}
