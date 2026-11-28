import React from 'react';

export default function Logo({
  className = "w-24 sm:w-28 md:w-32 h-auto",
  bgStroke = "#FFFFFF",
  color = "#0F172A",
  colorM,
  colorA,
  monogramOnly = false,
}) {
  const firstFill = colorM || color;
  const secondFill = colorA || color;

  if (monogramOnly) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="35 28 290 180"
        className={className}
        aria-label="Abubakar Zewar Monogram"
      >
        <defs>
          <style>
            {`
              .logo-mono-first {
                font-family: 'Playfair Display', 'Cinzel', Georgia, serif;
                font-size: 205px;
                font-weight: 800;
                fill: ${firstFill};
              }
              .logo-mono-second {
                font-family: 'Playfair Display', 'Cinzel', Georgia, serif;
                font-size: 205px;
                font-weight: 800;
                fill: ${secondFill};
              }
            `}
          </style>
        </defs>

        <g transform="translate(22, 10)">
          <text x="20" y="188" className="logo-mono-first" letterSpacing="-0.04em">A</text>
          <text x="150" y="188" className="logo-mono-second" letterSpacing="-0.04em">Z</text>
          <line x1="154" y1="26" x2="184" y2="192" stroke={bgStroke} strokeWidth="6" />
          <line x1="152" y1="26" x2="182" y2="192" stroke={firstFill} strokeWidth="2.4" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 25 500 270"
      className={className}
      aria-label="Abubakar Zewar Monogram Logo"
    >
      <defs>
        <style>
          {`
            .logo-mono-first {
              font-family: 'Playfair Display', 'Cinzel', Georgia, serif;
              font-size: 220px;
              font-weight: 800;
              fill: ${firstFill};
            }
            .logo-mono-second {
              font-family: 'Playfair Display', 'Cinzel', Georgia, serif;
              font-size: 220px;
              font-weight: 800;
              fill: ${secondFill};
            }
            .logo-name-text {
              font-family: 'Playfair Display', 'Cinzel', Georgia, serif;
              font-size: 36px;
              font-weight: 800;
              letter-spacing: 0.18em;
              fill: ${color};
            }
          `}
        </style>
      </defs>

      {/* Interlocking AZ Monogram */}
      <g transform="translate(88, 10)">
        <text x="20" y="198" className="logo-mono-first" letterSpacing="-0.04em">A</text>
        <text x="160" y="198" className="logo-mono-second" letterSpacing="-0.04em">Z</text>
        <line x1="164" y1="28" x2="198" y2="202" stroke={bgStroke} strokeWidth="6" />
        <line x1="162" y1="28" x2="196" y2="202" stroke={firstFill} strokeWidth="2.5" />
      </g>

      {/* Subtitle Text: ABUBAKAR ZEWAR */}
      <text x="250" y="280" textAnchor="middle" className="logo-name-text">
        ABUBAKAR ZEWAR
      </text>
    </svg>
  );
}
