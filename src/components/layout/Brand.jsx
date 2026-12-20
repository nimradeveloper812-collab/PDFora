import { Link } from 'react-router-dom';

export default function Brand() {
  return (
    <Link to="/" className="brand-link" dir="ltr" aria-label="PDFora home">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M3 11a4 4 0 0 1 4-4h15l8 8v18a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" fill="#87B6FF" transform="rotate(-9 17 22)" />
        <path d="M10 6a4 4 0 0 1 4-4h14l9 9v19a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#245DE7" />
        <path d="M28 2v6a3 3 0 0 0 3 3h6" fill="#ABCFFF" />
        <path d="M18 26V13h6a4.5 4.5 0 1 1 0 9h-6" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>PDF<span className="text-blue-600 dark:text-blue-400">ora</span></span>
    </Link>
  );
}
