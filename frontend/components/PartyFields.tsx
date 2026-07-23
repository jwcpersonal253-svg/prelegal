"use client";

import type { PartyInfo } from "@/lib/types";
import { captionClass, inputClass, labelClass } from "@/lib/formStyles";

interface PartyFieldsProps {
  label: string;
  value: PartyInfo;
  onChange: (value: PartyInfo) => void;
}

const FIELDS: { key: keyof PartyInfo; label: string; type: string }[] = [
  { key: "name", label: "Print Name", type: "text" },
  { key: "title", label: "Title", type: "text" },
  { key: "company", label: "Company", type: "text" },
  { key: "noticeAddress", label: "Notice Address (email or postal)", type: "text" },
  { key: "date", label: "Date", type: "date" },
];

export default function PartyFields({ label, value, onChange }: PartyFieldsProps) {
  function update<K extends keyof PartyInfo>(field: K, fieldValue: PartyInfo[K]) {
    onChange({ ...value, [field]: fieldValue });
  }

  return (
    <fieldset className="space-y-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {label}
      </legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {FIELDS.map(({ key, label: fieldLabel, type }) => (
          <label key={key} className={labelClass}>
            <span className={captionClass}>{fieldLabel}</span>
            <input
              type={type}
              value={value[key]}
              onChange={(e) => update(key, e.target.value)}
              className={inputClass}
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
