import React from 'react';
import { ocrLanguages } from '../../services/documentLanguages';

export default function OcrLanguages({ value, onChange }) {
  return (
    <div className="space-y-2 text-left">
      <label className="block space-y-1 text-xs font-bold">
        <span>Languages on scanned pages</span>
        <select
          className="w-full rounded-xl border border-zinc-300 dark:border-[#2A2E45] bg-zinc-50 dark:bg-[#1B1E2E] p-2.5 text-xs"
          value=""
          onChange={event => onChange([...value, event.target.value])}
        >
          <option value="" disabled>{value.length ? 'Add another language' : 'Choose a scan language'}</option>
          {Object.entries(ocrLanguages).map(([code, name]) => (
            <option key={code} value={code} disabled={value.includes(code)}>{name}</option>
          ))}
        </select>
      </label>
      <div className="flex flex-wrap gap-1.5">
        {value.map(code => (
          <button key={code} type="button" aria-label={'Remove ' + ocrLanguages[code]}
            className="rounded-lg bg-blue-100 px-2 py-1 text-xs text-blue-900"
            onClick={() => onChange(value.filter(item => item !== code))}>
            {ocrLanguages[code]} ×
          </button>
        ))}
      </div>
      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
        Selectable text stays in its original language. For scans, choose the main language first and add others if needed. No translation is applied.
      </p>
    </div>
  );
}
