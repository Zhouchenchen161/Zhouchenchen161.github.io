// Gate locations are based on the published Minhang campus map from SJTU.
// Road lines are simplified for orientation. No building or office pin is shown.
const gates = [
  [488, 133], // East Gate, 5000 Lianhua Road
  [443, 227], // South Gate, 600 Dongchuan Road
  [109, 253], // Swimming Pool Gate, 1001 Cangyuan Road
  [101, 141], // North Gate 1, 901 Jianchuan Road
  [362, 68],  // North Gate 3, 601 Jianchuan Road
  [91, 218],  // West Gate 2, 1101 Cangyuan Road
  [233, 106], // North Gate 2, 701 Jianchuan Road
]

const roads = [
  'M14 334Q113 311 191 290L443 227Q508 210 574 193',
  'M53 358Q111 294 109 253L91 218Q71 181 101 141L128 39',
  'M20 161L101 141L362 68Q441 47 552 22',
  'M449 353Q456 294 443 227L488 133Q514 79 534 36',
]

export default function CampusMap() {
  return (
    <svg className="lab-contact-map" viewBox="0 0 580 370" role="img"
      aria-labelledby="campus-map-diagram-title campus-map-diagram-desc">
      <title id="campus-map-diagram-title">Minhang Campus entrance map</title>
      <desc id="campus-map-diagram-desc">
        Siyuan Gate is on the south side of Shanghai Jiao Tong University’s Minhang Campus at
        800 Dongchuan Road. The other dots mark campus entrances. The map is schematic.
      </desc>
      <rect width="580" height="370" fill="#f1f4f5" />
      <path d="M106 151 363 79 506 44 432 220 187 279 120 296 119 250 101 213Q87 173 106 151Z"
        fill="#dfebd9" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {roads.map(road => <path key={road} d={road} stroke="#d0d8dd" strokeWidth="17" />)}
        {roads.map(road => <path key={road} d={road} stroke="#fff" strokeWidth="14" />)}
      </g>
      <g fill="#4c5b68" fontSize="15" fontFamily="system-ui, sans-serif">
        <text x="159" y="79" transform="rotate(-16 159 79)">Jianchuan Road</text>
        <text x="334" y="315" transform="rotate(-14 334 315)">Dongchuan Road</text>
        <text x="65" y="247" transform="rotate(-82 65 247)">Cangyuan Road</text>
        <text x="528" y="157" transform="rotate(-66 528 157)">Lianhua Road</text>
      </g>
      <g fill="#254239" textAnchor="middle">
        <text x="287" y="159" fontFamily="Georgia, serif" fontSize="39">Minhang Campus</text>
        <text x="287" y="188" fontFamily="system-ui, sans-serif" fontSize="19">Shanghai Jiao Tong University</text>
      </g>
      {gates.map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#647485" stroke="#fff" strokeWidth="2" />)}
      <path d="M191 290c-3-6-12-13-12-20a12 12 0 1 1 24 0c0 7-9 14-12 20Z" fill="#a72035" stroke="#fff" strokeWidth="2" />
      <circle cx="191" cy="270" r="3.6" fill="#fff" />
      <rect x="114" y="303" width="174" height="47" rx="4" fill="#fff" stroke="#d0d8dd" />
      <g textAnchor="middle" fontFamily="system-ui, sans-serif">
        <text x="201" y="322" fill="#8e1d31" fontSize="17" fontWeight="650">Siyuan Gate</text>
        <text x="201" y="341" fill="#465365" fontSize="15">800 Dongchuan Road</text>
      </g>
      <g transform="translate(552 270)" fill="#465365">
        <text y="-6" textAnchor="middle" fontSize="13" fontFamily="system-ui, sans-serif">N</text>
        <path d="M0 0 6 17 0 14-6 17Z" />
      </g>
    </svg>
  )
}
