import { routes } from './routes';

// The two panels use different scales. Numbers correspond to route.stop in the text.
type Pin = [x: number, y: number, label: string, dx: number, dy: number];
const layers: [string, Pin[]][] = [
  ['M128 130 Q121 104 99 80 L35 63', [
    [128,130,'Sé',26,6], [99,80,'S. Pedro',25,5], [35,63,'Castelo',-13,-27],
  ]],
  ['M199 463 Q258 466 277 508 C360 546 329 616 258 614 Q127 589 199 463', [
    [199,463,'',0,0], [277,508,'Nascente',-15,37], [258,614,'Maunça',-86,4],
  ]],
  ['M183 198 Q248 206 250 254 T344 306', [
    [183,198,'',0,0], [250,254,'S. Agostinho',-132,6], [344,306,'Moinho',-87,5],
  ]],
  ['M52 202 Q98 194 144 198 Q205 147 277 125', [
    [52,202,'P. Rodrigues Lobo',-38,36], [144,198,'J. Camões',-27,-27], [277,125,'P. do Avião',-44,-28],
  ]],
  ['M65 381 L116 397 Q162 407 159 463', [
    [65,381,'Cortes',-45,-26], [116,397,'Casa-Museu',26,4], [159,463,'Fontes',-81,6],
  ]],
];

export default function RouteMap({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 380 653" className="block w-full rounded-2xl" role="img" aria-labelledby="map-title">
      <title id="map-title">{title}</title>
      <rect width="380" height="330" rx="18" fill="#faf0de" />
      <rect y="336" width="380" height="317" rx="18" fill="#eef2df" />
      <g fill="#ceddb9">
        <path d="M0 85 Q73 55 90 145 T0 181Z M226 104 Q239 57 327 85 T329 149 Q205 169 226 104" />
        <path d="M0 609 Q48 490 116 535 T246 567 Q322 493 380 576 L380 631 Q380 653 360 653 H20 Q0 653 0 632Z" />
      </g>
      <path fill="none" stroke="#9dd3db" strokeWidth="14" d="M197 0 Q286 71 207 143 T283 243 Q339 244 380 296 M49 336 Q25 432 137 438 T277 508" />
      <path fill="none" stroke="#67563e" strokeWidth="2" d="M18 132V99h8v6h8v-6h8v6h8v-6h8v33H18 M30 132v-10q8-13 16 0v10 M327 54l7-20 7 20-7-5z M32 586l41-66 40 66 M77 555l23-38 40 69 M61 539l12 8 9-11" />
      <g fill="#244b53" fontSize="16" fontWeight="700">
        <text x="327" y="26">N</text>
        <text x="231" y="36">Rio Lis</text>
        <text x="22" y="298" fontSize="25" fontFamily="serif">Leiria</text>
        <text x="225" y="365">Cortes · PR4</text>
        {layers.map(([d, pins], i) => (
          <g key={d}>
            <path d={d} stroke={routes[i].color} strokeDasharray="7 5" strokeWidth="4" fill="none" />
            {pins.map(([x,y,label,dx,dy], j) => (
              <g key={j} transform={`translate(${x} ${y})`}>
                <circle r="18" fill={routes[i].color} stroke="#fff" strokeWidth="2" />
                <text textAnchor="middle" y="5" fill="white" fontSize="14">{i+1}.{j+1}</text>
                <text x={dx} y={dy} stroke="#fff9ec" strokeWidth="4" paintOrder="stroke">{label}</text>
              </g>
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
