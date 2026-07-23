# Mutual NDA Creator (PL-3 prototype)

A Next.js app for drafting a completed [Common Paper Mutual NDA](https://commonpaper.com/standards/mutual-nda/1.0/). Fill in the form and the document preview on the right updates live; use **Download PDF** to save the completed agreement locally via the browser's print-to-PDF.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

- `app/page.tsx` is a Server Component that reads `../templates/Mutual-NDA.md` (the Standard Terms, added in PL-2) at render time and converts it to HTML, keeping `templates/` as the single source of truth for the legal text rather than duplicating it into the frontend.
- `lib/nda-template.ts` holds the pure client-safe helpers that substitute the `coverpage_link` tokens (Purpose, Effective Date, MNDA Term, etc.) in that HTML with the user's entered values on every keystroke.
- `components/NdaForm.tsx` and `components/NdaPreview.tsx` render the Cover Page fields as a form and a live document preview, respectively.
- The Cover Page itself is rendered natively as a React form/preview (matching the fields in `../templates/Mutual-NDA-coverpage.md`) rather than parsed from that file's checkbox/table markdown syntax.

This is a client-side-only prototype: no backend, no persistence, no e-signature capture — form state lives only in the browser.
