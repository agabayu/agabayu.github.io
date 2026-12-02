/** A small drawn document icon with a red "PDF" label (for the resume). */
export default function PdfIcon({ size = 22 }: { size?: number }) {
  return (
    <svg className="pdf-icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M5 1.5h10l5 5V21a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 21V3a1.5 1.5 0 0 1 1-1.5z" fill="#fff" stroke="#b9b9b9" />
      <path d="M15 1.5V5a1.5 1.5 0 0 0 1.5 1.5H20" fill="#ececec" stroke="#b9b9b9" />
      <path d="M7 9.5h9M7 12h9M7 14.5h6" stroke="#d5d5d5" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="2" y="16" width="14" height="6" rx="1.5" fill="#d64545" />
      <text x="9" y="20.6" textAnchor="middle" fontSize="4.6" fontWeight="700" fill="#fff" fontFamily="Helvetica, Arial, sans-serif">PDF</text>
    </svg>
  )
}
