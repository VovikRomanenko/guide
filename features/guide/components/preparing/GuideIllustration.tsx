import { useId } from "react";

/** A page being written: shown while the guide is being prepared. */
export function GuideIllustration({ className = "" }: { className?: string }) {
  // Unique gradient ids: the same SVG may be on the page twice.
  const id = useId();
  const bg = `${id}-bg`;
  const pen = `${id}-pen`;

  return (
    <svg aria-hidden className={className} viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={bg} x2="1" y2="1">
          <stop stopColor="#EAE4FC" />
          <stop offset="1" stopColor="#E1D9FA" />
        </linearGradient>
        <linearGradient id={pen} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#7653F5" />
          <stop offset="1" stopColor="#4935E8" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="160" r="151" fill="none" stroke="#D2C4FA" strokeWidth="4" strokeDasharray="6 19" strokeLinecap="round" />
      <circle cx="160" cy="160" r="131" fill={`url(#${bg})`} />
      <rect x="82" y="70" width="140" height="181" rx="23" fill="#C9B9F6" transform="rotate(9 152 160)" />
      <rect x="73" y="63" width="142" height="181" rx="22" fill="#FFF" stroke="#BBA7F3" strokeWidth="4" />
      <path d="M106 100h77M106 126h77M106 152h54M106 178h31" fill="none" stroke="#AE97EF" strokeWidth="10" strokeLinecap="round" />
      <path d="M146 193L222 121L250 149L174 221L142 226Z" fill={`url(#${pen})`} stroke="#FFF" strokeWidth="6" strokeLinejoin="round" />
      <path d="M146 193L174 221L142 226Z" fill="#35217D" />
      <path d="M251 37L260 62L285 72L260 81L251 106L242 81L217 72L242 62Z" fill="#4935E8" stroke="#F5F2FF" strokeWidth="2" />
      <path d="M49 198L55 213L70 219L55 225L49 241L43 225L28 219L43 213Z" fill="#A38AF4" />
    </svg>
  );
}
