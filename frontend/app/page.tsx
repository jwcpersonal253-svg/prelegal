import NdaApp from "@/components/NdaApp";
import { loadStandardTermsTemplateHtml } from "@/lib/nda-content.server";

export default function Home() {
  const standardTermsTemplateHtml = loadStandardTermsTemplateHtml();

  return (
    <div className="min-h-full bg-zinc-50 dark:bg-zinc-950 print:bg-white">
      <NdaApp standardTermsTemplateHtml={standardTermsTemplateHtml} />
    </div>
  );
}
