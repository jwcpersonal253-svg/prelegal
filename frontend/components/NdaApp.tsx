"use client";

import { useEffect, useState } from "react";
import NdaForm from "./NdaForm";
import NdaPreview from "./NdaPreview";
import { defaultNdaFormData } from "@/lib/types";
import { suggestedFileName } from "@/lib/nda-template";

interface NdaAppProps {
  standardTermsTemplateHtml: string;
}

function todayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function NdaApp({ standardTermsTemplateHtml }: NdaAppProps) {
  const [data, setData] = useState(() => defaultNdaFormData(todayIso()));

  useEffect(() => {
    document.title = `${suggestedFileName(data)}.pdf`;
  }, [data]);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 lg:flex-row lg:items-start">
      <div className="print:hidden lg:sticky lg:top-8 lg:w-[420px] lg:shrink-0">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Mutual NDA Creator
          </h1>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Download PDF
          </button>
        </div>
        <NdaForm value={data} onChange={setData} />
      </div>
      <div className="flex-1">
        <NdaPreview data={data} standardTermsTemplateHtml={standardTermsTemplateHtml} />
      </div>
    </div>
  );
}
