import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, ArrowRight } from 'lucide-react';

export default function SizeCheck() {
  const [limit, setLimit] = useState(200);
  const [bytes, setBytes] = useState(null);
  const [error, setError] = useState('');
  const difference = bytes - limit * 1000;
  const number = value => value.toLocaleString('en-US');

  function checkFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    const valid = /\.pdf$/i.test(file.name) && file.size > 0;
    setBytes(valid ? file.size : null);
    setError(valid ? '' : 'Choose a non-empty PDF file.');
    event.target.value = '';
  }

  return (
    <section className="size-check" aria-labelledby="size-heading">
      <div className="flex items-center gap-3">
        <FileCheck2 aria-hidden size={26} className="text-blue-600 dark:text-blue-400" />
        <h2 className="font-bold text-xl" id="size-heading">Check your PDF size</h2>
      </div>
      <p>Choose the limit on your form. This check reads the file size on your device without uploading the PDF.</p>
      <div className="size-actions">
        <label>Upload limit
          <select value={limit} onChange={e => setLimit(Number(e.target.value))}>
            {[50, 100, 200, 300, 500, 1000, 2000, 5000].map(n =>
              <option key={n} value={n}>{n >= 1000 ? n / 1000 + ' MB' : n + ' KB'}</option>)}
          </select>
        </label>
        <label className="size-file">Choose PDF
          <input type="file" accept=".pdf,application/pdf" onChange={checkFile} />
        </label>
      </div>
      <output aria-live="polite">
        {error || (bytes === null ? 'Under ' + number(limit * 1000) + ' bytes (1 KB = 1,000 bytes).' :
          number(bytes) + ' bytes. ' + (difference === 0 ? 'Exactly at the limit. Reduce the size if the form says “under”.'
          : number(Math.abs(difference)) + ' bytes ' + (difference > 0 ? 'over' : 'below') + ' the limit.'))}
      </output>
      {bytes !== null && difference >= 0 &&
        <Link to="/compress-to-kb">Compress this PDF <ArrowRight size={16} aria-hidden /></Link>}
    </section>
  );
}
