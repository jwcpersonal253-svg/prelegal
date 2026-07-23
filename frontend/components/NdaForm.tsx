"use client";

import type { NdaFormData } from "@/lib/types";
import { clampYears } from "@/lib/nda-template";
import { captionClass, inputClass, labelClass } from "@/lib/formStyles";
import PartyFields from "./PartyFields";

interface NdaFormProps {
  value: NdaFormData;
  onChange: (value: NdaFormData) => void;
}

export default function NdaForm({ value, onChange }: NdaFormProps) {
  function set<K extends keyof NdaFormData>(field: K, fieldValue: NdaFormData[K]) {
    onChange({ ...value, [field]: fieldValue });
  }

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div>
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Mutual NDA Details
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Fill in the fields below — the document on the right updates live.
        </p>
      </div>

      <label className={labelClass}>
        <span className={captionClass}>
          Purpose <span className="text-zinc-400">— how Confidential Information may be used</span>
        </span>
        <textarea
          rows={2}
          value={value.purpose}
          onChange={(e) => set("purpose", e.target.value)}
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        <span className={captionClass}>Effective Date</span>
        <input
          type="date"
          value={value.effectiveDate}
          onChange={(e) => set("effectiveDate", e.target.value)}
          className={`${inputClass} max-w-xs`}
        />
      </label>

      <fieldset className="space-y-2">
        <legend className={captionClass}>
          MNDA Term — the length of this MNDA
        </legend>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="mndaTermType"
              checked={value.mndaTermType === "expires"}
              onChange={() => set("mndaTermType", "expires")}
            />
            Expires
            <input
              type="number"
              min={1}
              value={value.mndaTermYears}
              disabled={value.mndaTermType !== "expires"}
              onChange={(e) =>
                set("mndaTermYears", clampYears(Number(e.target.value)))
              }
              className={`${inputClass} w-20 disabled:opacity-50`}
            />
            year(s) from Effective Date
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="mndaTermType"
              checked={value.mndaTermType === "continues"}
              onChange={() => set("mndaTermType", "continues")}
            />
            Continues until terminated in accordance with the terms of the MNDA
          </label>
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className={captionClass}>
          Term of Confidentiality — how long Confidential Information is protected
        </legend>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="confidentialityTermType"
              checked={value.confidentialityTermType === "years"}
              onChange={() => set("confidentialityTermType", "years")}
            />
            <input
              type="number"
              min={1}
              value={value.confidentialityTermYears}
              disabled={value.confidentialityTermType !== "years"}
              onChange={(e) =>
                set(
                  "confidentialityTermYears",
                  clampYears(Number(e.target.value))
                )
              }
              className={`${inputClass} w-20 disabled:opacity-50`}
            />
            year(s) from Effective Date (trade secrets protected until no longer a trade secret)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="confidentialityTermType"
              checked={value.confidentialityTermType === "perpetual"}
              onChange={() => set("confidentialityTermType", "perpetual")}
            />
            In perpetuity
          </label>
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={labelClass}>
          <span className={captionClass}>Governing Law (state)</span>
          <input
            type="text"
            placeholder="e.g. Delaware"
            value={value.governingLaw}
            onChange={(e) => set("governingLaw", e.target.value)}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span className={captionClass}>Jurisdiction (courts)</span>
          <input
            type="text"
            placeholder="e.g. New Castle, DE"
            value={value.jurisdiction}
            onChange={(e) => set("jurisdiction", e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <label className={labelClass}>
        <span className={captionClass}>MNDA Modifications (optional)</span>
        <textarea
          rows={2}
          value={value.modifications}
          onChange={(e) => set("modifications", e.target.value)}
          className={inputClass}
        />
      </label>

      <PartyFields
        label="Party 1"
        value={value.party1}
        onChange={(party1) => set("party1", party1)}
      />
      <PartyFields
        label="Party 2"
        value={value.party2}
        onChange={(party2) => set("party2", party2)}
      />
    </form>
  );
}
