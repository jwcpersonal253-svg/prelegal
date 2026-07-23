"use client";

import { useMemo } from "react";
import type { NdaFormData } from "@/lib/types";
import {
  describeConfidentialityTerm,
  describeMndaTerm,
  formatDate,
  interpolateStandardTerms,
} from "@/lib/nda-template";

interface NdaPreviewProps {
  data: NdaFormData;
  standardTermsTemplateHtml: string;
}

function PartyColumn({
  label,
  party,
}: {
  label: string;
  party: NdaFormData["party1"];
}) {
  return (
    <div className="space-y-1">
      <div className="font-semibold">{label}</div>
      <div className="border-b border-zinc-400 pb-1">&nbsp;</div>
      <div className="text-zinc-500">Signature</div>
      <div className="mt-2">{party.name || "—"}</div>
      <div className="text-zinc-500">Print Name</div>
      <div className="mt-2">{party.title || "—"}</div>
      <div className="text-zinc-500">Title</div>
      <div className="mt-2">{party.company || "—"}</div>
      <div className="text-zinc-500">Company</div>
      <div className="mt-2">{party.noticeAddress || "—"}</div>
      <div className="text-zinc-500">Notice Address</div>
      <div className="mt-2">{party.date ? formatDate(party.date) : "—"}</div>
      <div className="text-zinc-500">Date</div>
    </div>
  );
}

export default function NdaPreview({
  data,
  standardTermsTemplateHtml,
}: NdaPreviewProps) {
  const standardTermsHtml = useMemo(
    () => interpolateStandardTerms(standardTermsTemplateHtml, data),
    [standardTermsTemplateHtml, data]
  );

  return (
    <div
      id="nda-document"
      className="mx-auto max-w-3xl space-y-8 bg-white p-10 text-sm leading-relaxed text-zinc-900 shadow print:shadow-none dark:bg-white dark:text-zinc-900"
    >
      <header className="space-y-1 text-center">
        <h1 className="text-xl font-bold">Mutual Non-Disclosure Agreement</h1>
        <p className="text-xs text-zinc-500">
          Cover Page incorporating the Common Paper Mutual NDA Standard Terms
          Version 1.0
        </p>
      </header>

      <section className="space-y-4">
        <div>
          <h3 className="font-semibold">Purpose</h3>
          <p>{data.purpose || "[Purpose]"}</p>
        </div>

        <div>
          <h3 className="font-semibold">Effective Date</h3>
          <p>{formatDate(data.effectiveDate)}</p>
        </div>

        <div>
          <h3 className="font-semibold">MNDA Term</h3>
          <p>{describeMndaTerm(data)}</p>
        </div>

        <div>
          <h3 className="font-semibold">Term of Confidentiality</h3>
          <p>{describeConfidentialityTerm(data)}</p>
        </div>

        <div>
          <h3 className="font-semibold">Governing Law &amp; Jurisdiction</h3>
          <p>Governing Law: {data.governingLaw || "[Governing Law]"}</p>
          <p>Jurisdiction: {data.jurisdiction || "[Jurisdiction]"}</p>
        </div>

        {data.modifications && (
          <div>
            <h3 className="font-semibold">MNDA Modifications</h3>
            <p className="whitespace-pre-wrap">{data.modifications}</p>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 gap-6 border-t border-zinc-300 pt-6 sm:grid-cols-2">
        <PartyColumn label="Party 1" party={data.party1} />
        <PartyColumn label="Party 2" party={data.party2} />
      </section>

      <section className="space-y-4 border-t border-zinc-300 pt-6">
        <h2 className="text-center text-lg font-bold">Standard Terms</h2>
        <div
          className="nda-standard-terms space-y-3"
          dangerouslySetInnerHTML={{ __html: standardTermsHtml }}
        />
      </section>
    </div>
  );
}
