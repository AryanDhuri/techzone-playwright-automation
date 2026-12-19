/**
 * Inline SVG Product Illustrations.
 * Using inline SVGs guarantees crisp visuals, theme harmony,
 * and zero broken external image links.
 */

export function getProductSVG(type, accent = '#38bdf8') {
  switch (type) {
    case 'laptop':
      return `
        <svg viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="34" y="18" width="152" height="90" rx="10" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <rect x="44" y="28" width="132" height="70" rx="5" fill="var(--svg-screen)"/>
          <circle cx="110" cy="23" r="2" fill="${accent}" opacity="0.8"/>
          <path d="M62 78L88 52L112 72L134 46L158 76" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="58" y="42" width="38" height="6" rx="3" fill="${accent}" opacity="0.45"/>
          <path d="M16 112H204L194 126H26L16 112Z" fill="var(--svg-body)" stroke="${accent}" stroke-opacity="0.5" stroke-width="2"/>
          <rect x="92" y="112" width="36" height="5" rx="2" fill="${accent}" opacity="0.65"/>
        </svg>`;

    case 'phone':
      return `
        <svg viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="34" y="10" width="72" height="140" rx="16" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <rect x="41" y="20" width="58" height="118" rx="10" fill="var(--svg-screen)"/>
          <rect x="58" y="25" width="24" height="5" rx="2.5" fill="var(--svg-body)"/>
          <circle cx="70" cy="64" r="18" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2"/>
          <path d="M62 64L68 70L79 57" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="50" y="96" width="40" height="6" rx="3" fill="${accent}" opacity="0.55"/>
          <rect x="56" y="108" width="28" height="5" rx="2.5" fill="${accent}" opacity="0.32"/>
          <rect x="58" y="130" width="24" height="3" rx="1.5" fill="${accent}" opacity="0.65"/>
        </svg>`;

    case 'headphones':
      return `
        <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M40 90V76C40 42.86 62.38 18 90 18C117.62 18 140 42.86 140 76V90" stroke="${accent}" stroke-width="9" stroke-linecap="round"/>
          <path d="M44 76C44 46 64 25 90 25C116 25 136 46 136 76" stroke="var(--svg-body)" stroke-width="5" stroke-linecap="round"/>
          <rect x="26" y="74" width="28" height="52" rx="12" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <rect x="126" y="74" width="28" height="52" rx="12" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <rect x="35" y="88" width="10" height="24" rx="5" fill="${accent}" opacity="0.55"/>
          <rect x="135" y="88" width="10" height="24" rx="5" fill="${accent}" opacity="0.55"/>
        </svg>`;

    case 'earbuds':
      return `
        <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="44" y="54" width="92" height="72" rx="28" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <path d="M44 82H136" stroke="${accent}" stroke-opacity="0.5" stroke-width="2"/>
          <circle cx="90" cy="96" r="4" fill="${accent}"/>
          <circle cx="68" cy="36" r="14" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <rect x="64" y="46" width="8" height="26" rx="4" fill="${accent}" opacity="0.8"/>
          <circle cx="112" cy="36" r="14" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <rect x="108" y="46" width="8" height="26" rx="4" fill="${accent}" opacity="0.8"/>
        </svg>`;

    case 'keyboard':
      return `
        <svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="16" y="34" width="188" height="68" rx="12" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <g fill="${accent}" opacity="0.72">
            <rect x="28" y="46" width="14" height="12" rx="3"/>
            <rect x="46" y="46" width="14" height="12" rx="3"/>
            <rect x="64" y="46" width="14" height="12" rx="3"/>
            <rect x="82" y="46" width="14" height="12" rx="3"/>
            <rect x="100" y="46" width="14" height="12" rx="3"/>
            <rect x="118" y="46" width="14" height="12" rx="3"/>
            <rect x="136" y="46" width="14" height="12" rx="3"/>
            <rect x="154" y="46" width="14" height="12" rx="3"/>
            <rect x="172" y="46" width="20" height="12" rx="3"/>
          </g>
          <g fill="var(--svg-screen)" stroke="${accent}" stroke-opacity="0.45">
            <rect x="28" y="62" width="22" height="12" rx="3"/>
            <rect x="54" y="62" width="14" height="12" rx="3"/>
            <rect x="72" y="62" width="14" height="12" rx="3"/>
            <rect x="90" y="62" width="14" height="12" rx="3"/>
            <rect x="108" y="62" width="14" height="12" rx="3"/>
            <rect x="126" y="62" width="14" height="12" rx="3"/>
            <rect x="144" y="62" width="14" height="12" rx="3"/>
            <rect x="162" y="62" width="30" height="12" rx="3"/>
          </g>
          <rect x="28" y="78" width="28" height="12" rx="3" fill="${accent}" opacity="0.45"/>
          <rect x="60" y="78" width="90" height="12" rx="3" fill="${accent}" opacity="0.85"/>
          <rect x="154" y="78" width="38" height="12" rx="3" fill="${accent}" opacity="0.45"/>
        </svg>`;

    case 'mouse':
      return `
        <svg viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="34" y="18" width="72" height="124" rx="36" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <path d="M70 18V66" stroke="${accent}" stroke-width="2" opacity="0.7"/>
          <path d="M34 66H106" stroke="${accent}" stroke-width="2" opacity="0.4"/>
          <rect x="64" y="34" width="12" height="22" rx="6" fill="${accent}"/>
          <path d="M52 106C60 116 80 116 88 106" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
        </svg>`;

    default:
      return `
        <svg viewBox="0 0 200 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="28" y="36" width="144" height="62" rx="14" fill="var(--svg-body)" stroke="${accent}" stroke-width="2.5"/>
          <rect x="46" y="56" width="22" height="14" rx="3" fill="var(--svg-screen)" stroke="${accent}" stroke-width="1.8"/>
          <rect x="78" y="56" width="22" height="14" rx="3" fill="var(--svg-screen)" stroke="${accent}" stroke-width="1.8"/>
          <rect x="112" y="59" width="18" height="8" rx="4" fill="${accent}"/>
          <rect x="138" y="59" width="18" height="8" rx="4" fill="${accent}" opacity="0.65"/>
          <path d="M64 36V22C64 16 70 14 76 14H124" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="100" cy="84" r="3" fill="${accent}"/>
        </svg>`;
  }
}
