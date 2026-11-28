import type { ReactNode } from "react";

/**
 * A famous place for every country NixaFin serves, keyed by flag code.
 *
 * Each entry has an original flat illustration drawn on a 200 × 200 canvas.
 * To use a real photo instead, put the file in /public/landmarks/ and set
 * `photo`, e.g. `photo: "/landmarks/taj-mahal.jpg"`. Photos are shown cropped
 * to a circle, so pick one with the landmark in the middle.
 */
export interface Landmark {
  name: string;
  city: string;
  /** Sky gradient, top to bottom. */
  sky: [string, string];
  /** Ground band colour. */
  ground: string;
  /** Illustration, also used if the photo fails to load. */
  art: ReactNode;
  /** Photo URL. Local files in /public/landmarks/ work too. */
  photo?: string;
  /** Credit line required by the photo's licence. */
  credit?: { text: string; href: string };
}

/** Wikimedia Commons file → resized image URL and its file page. */
const commons = (file: string, author?: string, license?: string) => {
  const name = file.replace(/ /g, "_");
  return {
    photo: `https://commons.wikimedia.org/wiki/Special:FilePath/${
      encodeURIComponent(name)
    }?width=640`,
    credit: {
      text: [author, license].filter(Boolean).join(", ") ||
        "Wikimedia Commons",
      href: `https://commons.wikimedia.org/wiki/File:${
        encodeURIComponent(name)
      }`,
    },
  };
};

/**
 * Real photos, from Wikimedia Commons. Each one carries the credit its licence
 * asks for. Swap any of these for your own licensed photo by changing the URL.
 */
const photos: Record<string, ReturnType<typeof commons>> = {
  in: commons(
    "Taj Mahal, Early twilight, Agra, India.jpg",
    "Vyacheslav Argenberg",
    "CC BY 4.0",
  ),
  sg: commons(
    "Marina Bay Sands in the evening - 20101120.jpg",
    "Someformofhuman",
  ),
  hk: commons("Hong Kong Skyline Restitch - Dec 2007.jpg"),
  jp: commons("View of Mount Fuji from Hiroyama Park.jpg", undefined, "CC0"),
  ph: commons("Chocolate Hills overview.JPG"),
  vn: commons("Ha Long Bay.jpg"),
  id: commons("Borobudur-Nothwest-view.jpg"),
  ae: commons("Burj Khalifa.jpg"),
  sa: commons("Kingdom Centre.jpg"),
  qa: commons("Doha skyline.jpg"),
  om: commons("Sultan Qaboos Grand Mosque.jpg"),
  bh: commons("Bahrain World Trade Center.jpg"),
  kw: commons("Kuwait Towers.jpg"),
  ke: commons("Mount Kenya.jpg"),
  ng: commons("Zuma Rock.jpg"),
  za: commons("Table Mountain DanieVDM.jpg", "DanieVDM"),
  gh: commons("Cape Coast Castle.jpg"),
  ug: commons("Murchison Falls.jpg"),
  tz: commons("Mt. Kilimanjaro 12.2006.JPG"),
  eu: commons("Tour Eiffel Wikimedia Commons.jpg", "Benh LIEU SONG"),
  gb: commons("Big Ben 2007-1.jpg", "Alvesgaspar"),
  ch: commons("Matterhorn from Domhütte - 2.jpg"),
  pl: commons("Pałac Kultury i Nauki w Warszawie.jpg"),
  se: commons("Stockholm City Hall.jpg"),
  no: commons("Geirangerfjord.jpg"),
  us: commons(
    "HIghsmith 2017 LOC Statue of Liberty NY Harbor.jpg",
    "Carol M. Highsmith",
    "CC0",
  ),
  ca: commons("Toronto - ON - CN Tower bei Nacht2.jpg"),
  mx: commons("Chichen Itza 3.jpg"),
  br: commons("Christ the Redeemer - Cristo Redentor.jpg"),
  co: commons("Piedra del Peñol.jpg"),
  cl: commons("Moai Rano raraku.jpg"),
};

// Palette shared by every illustration (brand indigo family)
const S = "#3B3591"; // main silhouette
const M = "#5850FA"; // mid tone
const L = "#9A92FF"; // light tone
const W = "#FFFFFF";

const asia: Pick<Landmark, "sky" | "ground"> = {
  sky: ["#E7E3FF", "#FFF1F6"],
  ground: "#D9D4FF",
};
const middleEast = { sky: ["#FFE4C4", "#FFF7EC"], ground: "#F5D7B0" } as const;
const africa = { sky: ["#FFDCC7", "#FFF3EA"], ground: "#EFC9A8" } as const;
const europe = { sky: ["#D9E8FF", "#F3F8FF"], ground: "#CADCF7" } as const;
const americas = { sky: ["#D6F4F2", "#F1FCFB"], ground: "#BFE7E3" } as const;
const india = { sky: ["#FFE3D3", "#FFF6EF"], ground: "#F6D2BE" } as const;

const water = (y = 160, fill = "#B9B3FF") => (
  <>
    <rect x="0" y={y} width="200" height={200 - y} fill={fill} />
    <path
      d={`M30 ${y + 10} h28 M110 ${y + 16} h40 M60 ${y + 24} h22`}
      stroke={W}
      strokeWidth="2"
      strokeLinecap="round"
      opacity=".7"
    />
  </>
);

export const landmarks: Record<string, Landmark> = {
  in: {
    name: "Taj Mahal",
    city: "Agra",
    ...india,
    sky: [...india.sky],
    art: (
      <>
        <rect x="38" y="150" width="124" height="10" fill={M} />
        <rect x="44" y="92" width="6" height="58" fill={S} />
        <rect x="150" y="92" width="6" height="58" fill={S} />
        <circle cx="47" cy="90" r="4.5" fill={S} />
        <circle cx="153" cy="90" r="4.5" fill={S} />
        <rect x="62" y="108" width="76" height="42" fill={S} />
        <path d="M80 108 Q78 82 100 70 Q122 82 120 108 Z" fill={S} />
        <rect x="99" y="56" width="2" height="15" fill={S} />
        <path d="M64 108 Q64 96 71 93 Q78 96 78 108 Z" fill={S} />
        <path d="M122 108 Q122 96 129 93 Q136 96 136 108 Z" fill={S} />
        <path d="M91 150 V130 Q100 117 109 130 V150 Z" fill={L} />
        <path
          d="M68 150 V136 Q73 129 78 136 V150 Z M122 150 V136 Q127 129 132 136 V150 Z"
          fill={L}
        />
      </>
    ),
  },
  sg: {
    name: "Marina Bay Sands",
    city: "Singapore",
    ...asia,
    sky: [...asia.sky],
    art: (
      <>
        <path
          d="M56 160 L58 86 H72 L74 160 Z M93 160 L94 86 H108 L109 160 Z M129 160 L130 86 H144 L146 160 Z"
          fill={S}
        />
        <path d="M44 78 H164 L170 82 L164 86 H44 Z" fill={M} />
        <path d="M30 160 V130 H40 V160 Z M154 160 V120 H164 V160 Z" fill={L} />
        {water(158)}
      </>
    ),
  },
  hk: {
    name: "Victoria Harbour",
    city: "Hong Kong",
    ...asia,
    sky: [...asia.sky],
    art: (
      <>
        <path
          d="M0 120 Q50 70 100 96 Q150 64 200 110 V160 H0 Z"
          fill={L}
          opacity=".6"
        />
        <path d="M90 160 V58 L100 34 L112 62 V160 Z" fill={S} />
        <path d="M100 34 V160" stroke={L} strokeWidth="1.5" />
        <rect x="56" y="104" width="14" height="56" fill={M} />
        <rect x="72" y="86" width="14" height="74" fill={S} />
        <rect x="116" y="92" width="12" height="68" fill={M} />
        <rect x="130" y="110" width="16" height="50" fill={S} />
        <rect x="40" y="124" width="14" height="36" fill={S} />
        <rect x="148" y="124" width="14" height="36" fill={M} />
        {water(158)}
      </>
    ),
  },
  jp: {
    name: "Mount Fuji",
    city: "Shizuoka",
    ...asia,
    sky: [...asia.sky],
    art: (
      <>
        <path d="M14 160 L84 72 H116 L186 160 Z" fill={M} />
        <path
          d="M84 72 H116 L132 92 L122 89 L112 98 L102 89 L92 98 L82 89 L70 92 Z"
          fill={W}
        />
        <rect x="38" y="104" width="3" height="56" fill={S} />
        <path
          d="M26 112 H54 L48 106 H32 Z M28 124 H52 L47 118 H33 Z M30 136 H50 L45 130 H35 Z"
          fill={S}
        />
        <rect x="34" y="136" width="12" height="24" fill={S} />
      </>
    ),
  },
  ph: {
    name: "Chocolate Hills",
    city: "Bohol",
    ...asia,
    sky: [...asia.sky],
    art: (
      <>
        <path
          d="M0 160 Q20 118 44 160 Z M34 160 Q62 104 92 160 Z M84 160 Q110 96 138 160 Z M128 160 Q152 112 176 160 Z M166 160 Q186 124 206 160 Z"
          fill={M}
        />
        <path
          d="M18 160 Q38 132 58 160 Z M104 160 Q122 128 140 160 Z"
          fill={S}
        />
        <path
          d="M56 134 Q62 120 70 118 M104 122 Q110 108 118 106"
          stroke={W}
          strokeWidth="2"
          fill="none"
          opacity=".5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  vn: {
    name: "Ha Long Bay",
    city: "Quang Ninh",
    ...asia,
    sky: [...asia.sky],
    art: (
      <>
        <path d="M22 160 Q18 96 40 88 Q58 90 56 160 Z" fill={M} />
        <path d="M66 160 Q60 70 92 60 Q120 66 112 160 Z" fill={S} />
        <path d="M124 160 Q122 104 146 98 Q166 104 164 160 Z" fill={M} />
        <path d="M160 160 Q162 124 178 120 Q192 126 190 160 Z" fill={L} />
        {water(156)}
        <path d="M118 170 H150 L144 178 H124 Z" fill={S} />
        <path d="M128 168 V146 L140 152 Z M136 168 V140 L150 148 Z" fill={M} />
      </>
    ),
  },
  id: {
    name: "Borobudur",
    city: "Central Java",
    ...asia,
    sky: [...asia.sky],
    art: (
      <>
        <rect x="26" y="146" width="148" height="14" fill={S} />
        <rect x="38" y="134" width="124" height="12" fill={M} />
        <rect x="50" y="122" width="100" height="12" fill={S} />
        <rect x="62" y="110" width="76" height="12" fill={M} />
        <path
          d="M74 110 Q74 98 80 96 Q86 98 86 110 Z M114 110 Q114 98 120 96 Q126 98 126 110 Z"
          fill={S}
        />
        <path d="M86 110 Q86 82 100 78 Q114 82 114 110 Z" fill={S} />
        <rect x="98.5" y="62" width="3" height="17" fill={S} />
        <path
          d="M44 134 Q44 126 48 125 Q52 126 52 134 Z M148 134 Q148 126 152 125 Q156 126 156 134 Z"
          fill={L}
        />
      </>
    ),
  },
  ae: {
    name: "Burj Khalifa",
    city: "Dubai",
    ...middleEast,
    sky: [...middleEast.sky],
    art: (
      <>
        <path
          d="M78 160 V120 H84 V95 H89 V70 H93 V48 H96 L98.5 16 H101.5 L104 48 H107 V70 H111 V95 H116 V120 H122 V160 Z"
          fill={S}
        />
        <path d="M100 30 V160" stroke={L} strokeWidth="1.2" />
        <rect x="40" y="128" width="16" height="32" fill={M} />
        <rect x="58" y="112" width="14" height="48" fill={L} />
        <rect x="130" y="118" width="14" height="42" fill={L} />
        <rect x="146" y="132" width="18" height="28" fill={M} />
      </>
    ),
  },
  sa: {
    name: "Kingdom Centre",
    city: "Riyadh",
    ...middleEast,
    sky: [...middleEast.sky],
    art: (
      <>
        <path d="M76 160 V66 Q100 14 124 66 V160 Z" fill={S} />
        <path d="M86 80 Q100 42 114 80 Z" fill={middleEast.sky[1]} />
        <rect x="86" y="78" width="28" height="4" fill={S} />
        <path d="M100 82 V160" stroke={L} strokeWidth="1.2" />
        <rect x="40" y="130" width="22" height="30" fill={M} />
        <rect x="136" y="122" width="20" height="38" fill={M} />
        <rect x="158" y="138" width="14" height="22" fill={L} />
      </>
    ),
  },
  qa: {
    name: "Doha Corniche",
    city: "Doha",
    ...middleEast,
    sky: [...middleEast.sky],
    art: (
      <>
        <path d="M108 156 V60 Q108 44 120 44 Q132 44 132 60 V156 Z" fill={S} />
        <path
          d="M110 64 H130 M110 84 H130 M110 104 H130 M110 124 H130"
          stroke={L}
          strokeWidth="1.5"
        />
        <rect x="80" y="96" width="20" height="60" fill={M} />
        <path d="M140 156 V86 L152 70 L164 86 V156 Z" fill={M} />
        <rect x="56" y="118" width="18" height="38" fill={L} />
        {water(156)}
        <path d="M24 170 H70 L62 180 H32 Z" fill={S} />
        <path
          d="M44 168 V132 L66 166 Z"
          fill={W}
          stroke={S}
          strokeWidth="1.5"
        />
      </>
    ),
  },
  om: {
    name: "Sultan Qaboos Grand Mosque",
    city: "Muscat",
    ...middleEast,
    sky: [...middleEast.sky],
    art: (
      <>
        <rect x="36" y="128" width="128" height="32" fill={S} />
        <path d="M70 128 Q70 92 100 84 Q130 92 130 128 Z" fill={M} />
        <rect x="99" y="70" width="2" height="15" fill={S} />
        <circle cx="100" cy="68" r="3" fill={S} />
        <rect x="150" y="54" width="8" height="74" fill={S} />
        <path d="M148 54 H160 L154 40 Z" fill={S} />
        <rect x="40" y="88" width="6" height="40" fill={S} />
        <path d="M38 88 H48 L43 78 Z" fill={S} />
        <path
          d="M54 160 V142 Q60 134 66 142 V160 Z M94 160 V140 Q100 131 106 140 V160 Z M134 160 V142 Q140 134 146 142 V160 Z"
          fill={L}
        />
      </>
    ),
  },
  bh: {
    name: "Bahrain World Trade Center",
    city: "Manama",
    ...middleEast,
    sky: [...middleEast.sky],
    art: (
      <>
        <path d="M58 160 Q54 92 80 34 L90 36 Q80 100 90 160 Z" fill={S} />
        <path d="M142 160 Q146 92 120 34 L110 36 Q120 100 110 160 Z" fill={S} />
        {[78, 102, 126].map((y) => (
          <g key={y}>
            <rect x="86" y={y} width="28" height="3" fill={M} />
            <circle
              cx="100"
              cy={y + 1.5}
              r="8"
              fill="none"
              stroke={M}
              strokeWidth="2"
            />
          </g>
        ))}
      </>
    ),
  },
  kw: {
    name: "Kuwait Towers",
    city: "Kuwait City",
    ...middleEast,
    sky: [...middleEast.sky],
    art: (
      <>
        <path d="M84 160 L88 36 L90 18 L92 36 L96 160 Z" fill={S} />
        <circle cx="90" cy="92" r="22" fill={M} />
        <circle cx="90" cy="54" r="11" fill={M} />
        <path d="M118 160 L121 76 L124 160 Z" fill={S} />
        <circle cx="121" cy="104" r="15" fill={M} />
        <path d="M144 160 L146 70 L148 160 Z" fill={S} />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={78 + i * 6}
            cy={86 + (i % 2) * 8}
            r="1.6"
            fill={L}
          />
        ))}
        {water(156)}
      </>
    ),
  },
  ke: {
    name: "Mount Kenya",
    city: "Central Kenya",
    ...africa,
    sky: [...africa.sky],
    art: (
      <>
        <path
          d="M10 160 L70 96 L86 100 L100 62 L110 76 L118 70 L190 160 Z"
          fill={M}
        />
        <path
          d="M100 62 L110 76 L118 70 L126 82 L112 84 L104 78 L94 82 Z"
          fill={W}
        />
        <rect x="150" y="118" width="3" height="42" fill={S} />
        <path d="M128 120 Q152 104 176 120 Q152 126 128 120 Z" fill={S} />
      </>
    ),
  },
  ng: {
    name: "Zuma Rock",
    city: "Niger State",
    ...africa,
    sky: [...africa.sky],
    art: (
      <>
        <path d="M24 160 Q30 86 96 70 Q160 70 176 160 Z" fill={S} />
        <path
          d="M70 92 Q80 110 76 140 M108 80 Q120 110 118 146 M140 100 Q150 120 150 150"
          stroke={L}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          opacity=".6"
        />
        <path
          d="M0 160 Q40 146 80 160 Z M130 160 Q170 148 200 160 Z"
          fill={M}
        />
      </>
    ),
  },
  za: {
    name: "Table Mountain",
    city: "Cape Town",
    ...africa,
    sky: [...africa.sky],
    art: (
      <>
        <path d="M6 160 L44 96 H150 L176 132 L190 160 Z" fill={M} />
        <path d="M150 96 L164 76 L176 132 Z" fill={S} />
        <path d="M44 96 H150" stroke={W} strokeWidth="3" opacity=".6" />
        {[30, 48, 64, 82, 100, 116, 134].map((x, i) => (
          <rect
            key={x}
            x={x}
            y={140 - (i % 3) * 6}
            width="12"
            height={20 + (i % 3) * 6}
            fill={S}
          />
        ))}
      </>
    ),
  },
  gh: {
    name: "Cape Coast Castle",
    city: "Cape Coast",
    ...africa,
    sky: [...africa.sky],
    art: (
      <>
        <path
          d="M34 156 V112 H44 V106 H52 V112 H62 V106 H70 V112 H130 V106 H138 V112 H148 V106 H156 V112 H166 V156 Z"
          fill={W}
          stroke={S}
          strokeWidth="2"
        />
        <rect
          x="88"
          y="80"
          width="26"
          height="76"
          fill={W}
          stroke={S}
          strokeWidth="2"
        />
        <path d="M86 80 H116 V74 H86 Z" fill={S} />
        <path d="M95 156 V138 Q101 130 107 138 V156 Z" fill={S} />
        <path
          d="M50 126 h8 M74 126 h8 M126 126 h8 M146 126 h8"
          stroke={S}
          strokeWidth="3"
        />
        {water(156)}
      </>
    ),
  },
  ug: {
    name: "Murchison Falls",
    city: "Northern Uganda",
    ...africa,
    sky: [...africa.sky],
    art: (
      <>
        <path
          d="M0 160 V96 Q40 80 82 92 V160 Z M118 160 V90 Q160 78 200 98 V160 Z"
          fill={S}
        />
        <path d="M82 92 Q100 88 118 90 V160 H82 Z" fill={W} />
        <path
          d="M90 96 V156 M100 94 V158 M110 94 V156"
          stroke={L}
          strokeWidth="2"
        />
        <path d="M0 110 Q30 100 60 112 V160 H0 Z" fill={M} />
        {water(156)}
      </>
    ),
  },
  tz: {
    name: "Mount Kilimanjaro",
    city: "Kilimanjaro",
    ...africa,
    sky: [...africa.sky],
    art: (
      <>
        <path d="M0 160 L66 92 Q100 78 134 92 L200 160 Z" fill={M} />
        <path
          d="M66 92 Q100 78 134 92 L124 102 L112 96 L100 104 L88 96 L76 102 Z"
          fill={W}
        />
        <rect x="42" y="124" width="3" height="36" fill={S} />
        <path d="M22 126 Q44 112 66 126 Q44 132 22 126 Z" fill={S} />
        <rect x="156" y="132" width="2.5" height="28" fill={S} />
        <path d="M142 134 Q157 124 172 134 Q157 138 142 134 Z" fill={S} />
      </>
    ),
  },
  eu: {
    name: "Eiffel Tower",
    city: "Paris",
    ...europe,
    sky: [...europe.sky],
    art: (
      <>
        <path
          d="M68 160 Q92 112 96 42 L98.5 20 H101.5 L104 42 Q108 112 132 160 H118 Q106 132 100 132 Q94 132 82 160 Z"
          fill={S}
        />
        <rect x="80" y="110" width="40" height="5" fill={M} />
        <rect x="90" y="76" width="20" height="4" fill={M} />
        <path
          d="M30 160 Q60 146 90 160 Z M120 160 Q150 148 180 160 Z"
          fill={L}
        />
      </>
    ),
  },
  gb: {
    name: "Elizabeth Tower (Big Ben)",
    city: "London",
    ...europe,
    sky: [...europe.sky],
    art: (
      <>
        <rect x="18" y="122" width="78" height="38" fill={M} />
        <path
          d="M20 122 V114 M32 122 V112 M44 122 V114 M56 122 V112 M68 122 V114 M80 122 V112"
          stroke={M}
          strokeWidth="3"
        />
        <rect x="96" y="56" width="26" height="104" fill={S} />
        <rect x="93" y="52" width="32" height="8" fill={S} />
        <circle cx="109" cy="72" r="9" fill={W} />
        <path
          d="M109 66 V72 L113 74"
          stroke={S}
          strokeWidth="1.6"
          fill="none"
        />
        <path d="M96 52 L109 18 L122 52 Z" fill={S} />
        <rect x="128" y="132" width="54" height="28" fill={L} />
      </>
    ),
  },
  ch: {
    name: "The Matterhorn",
    city: "Zermatt",
    ...europe,
    sky: [...europe.sky],
    art: (
      <>
        <path d="M22 160 L92 34 L112 56 L178 160 Z" fill={M} />
        <path d="M92 34 L112 56 L104 62 L96 52 L86 70 L80 60 Z" fill={W} />
        <path d="M92 34 L100 160" stroke={S} strokeWidth="2" opacity=".4" />
        <path d="M0 160 Q50 124 100 146 Q150 124 200 150 V160 Z" fill={S} />
      </>
    ),
  },
  pl: {
    name: "Palace of Culture and Science",
    city: "Warsaw",
    ...europe,
    sky: [...europe.sky],
    art: (
      <>
        <rect x="36" y="124" width="128" height="36" fill={M} />
        <rect x="58" y="100" width="84" height="24" fill={S} />
        <rect x="74" y="76" width="52" height="24" fill={S} />
        <rect x="86" y="54" width="28" height="22" fill={S} />
        <path d="M86 54 L100 34 L114 54 Z" fill={S} />
        <rect x="99" y="10" width="2" height="26" fill={S} />
        <path
          d="M80 100 V90 M120 100 V90 M64 124 V114 M136 124 V114"
          stroke={S}
          strokeWidth="4"
        />
      </>
    ),
  },
  se: {
    name: "Stockholm City Hall",
    city: "Stockholm",
    ...europe,
    sky: [...europe.sky],
    art: (
      <>
        <rect x="26" y="116" width="148" height="40" fill={M} />
        <rect x="128" y="50" width="26" height="106" fill={S} />
        <path d="M126 50 H156 L148 40 H134 Z" fill={S} />
        <rect x="140" y="26" width="2" height="14" fill={S} />
        <path
          d="M134 24 l3 -6 l3 6 Z M139 22 l2 -6 l3 6 Z M144 24 l3 -6 l3 6 Z"
          fill="#F5B83D"
        />
        <path
          d="M40 156 V136 Q46 128 52 136 V156 Z M68 156 V136 Q74 128 80 136 V156 Z M96 156 V136 Q102 128 108 136 V156 Z"
          fill={L}
        />
        {water(156)}
      </>
    ),
  },
  no: {
    name: "Geirangerfjord",
    city: "Møre og Romsdal",
    ...europe,
    sky: [...europe.sky],
    art: (
      <>
        <path d="M0 160 V60 Q30 50 54 70 L78 160 Z" fill={S} />
        <path d="M200 160 V54 Q170 46 146 66 L120 160 Z" fill={M} />
        <path d="M60 160 L84 104 Q100 96 116 104 L138 160 Z" fill={L} />
        <path
          d="M30 64 Q36 100 40 150"
          stroke={W}
          strokeWidth="2"
          fill="none"
          opacity=".7"
        />
        {water(150)}
        <path d="M86 166 H112 L108 172 H90 Z" fill={S} />
      </>
    ),
  },
  us: {
    name: "Statue of Liberty",
    city: "New York",
    ...americas,
    sky: [...americas.sky],
    art: (
      <>
        <rect x="70" y="152" width="60" height="8" fill={S} />
        <path d="M80 152 L84 120 H116 L120 152 Z" fill={M} />
        <path d="M88 120 L92 76 Q100 66 108 76 L112 120 Z" fill={S} />
        <circle cx="100" cy="68" r="7" fill={S} />
        <path
          d="M91 62 L88 56 M96 60 L95 52 M100 60 V51 M104 60 L105 52 M109 62 L112 56"
          stroke={S}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M105 78 L114 42 L119 43 L111 80 Z" fill={S} />
        <path d="M110 40 H123 L120 34 H113 Z" fill={S} />
        <path
          d="M116.5 34 Q111 26 116.5 18 Q122 26 116.5 34 Z"
          fill="#F5B83D"
        />
        <path d="M89 92 L80 102 L90 104 Z" fill={S} />
      </>
    ),
  },
  ca: {
    name: "CN Tower",
    city: "Toronto",
    ...americas,
    sky: [...americas.sky],
    art: (
      <>
        <path d="M92 160 L97 74 H103 L108 160 Z" fill={S} />
        <ellipse cx="100" cy="74" rx="13" ry="6" fill={S} />
        <ellipse cx="100" cy="54" rx="5" ry="3" fill={S} />
        <rect x="99" y="14" width="2" height="42" fill={S} />
        {[30, 46, 60, 120, 136, 152].map((x, i) => (
          <rect
            key={x}
            x={x}
            y={120 - (i % 3) * 12}
            width="14"
            height={40 + (i % 3) * 12}
            fill={i % 2 ? M : L}
          />
        ))}
        {water(156)}
      </>
    ),
  },
  mx: {
    name: "Chichén Itzá",
    city: "Yucatán",
    ...americas,
    sky: [...americas.sky],
    art: (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={32 + i * 12}
            y={148 - i * 14}
            width={136 - i * 24}
            height="14"
            fill={i % 2 ? M : S}
          />
        ))}
        <rect x="86" y="68" width="28" height="22" fill={S} />
        <rect x="96" y="76" width="8" height="14" fill={L} />
        <path d="M92 162 L96 90 H104 L108 162 Z" fill={L} opacity=".8" />
      </>
    ),
  },
  br: {
    name: "Christ the Redeemer",
    city: "Rio de Janeiro",
    ...americas,
    sky: [...americas.sky],
    art: (
      <>
        <path d="M30 160 Q70 112 100 104 Q130 112 170 160 Z" fill={M} />
        <rect x="94" y="96" width="12" height="10" fill={S} />
        <path d="M96 96 L97.5 58 H102.5 L104 96 Z" fill={S} />
        <rect x="74" y="60" width="52" height="5" rx="2" fill={S} />
        <circle cx="100" cy="53" r="4.5" fill={S} />
        <path d="M150 160 Q166 120 180 112 Q192 130 196 160 Z" fill={S} />
      </>
    ),
  },
  co: {
    name: "El Peñol de Guatapé",
    city: "Antioquia",
    ...americas,
    sky: [...americas.sky],
    art: (
      <>
        <path d="M66 156 Q58 70 100 52 Q142 70 134 156 Z" fill={S} />
        <path
          d="M118 150 L104 140 L118 130 L104 120 L118 110 L104 100 L118 90 L106 80 L114 66"
          stroke={W}
          strokeWidth="2"
          fill="none"
          strokeLinejoin="round"
        />
        <path
          d="M0 156 Q30 140 60 156 Z M140 156 Q170 142 200 156 Z"
          fill={M}
        />
        {water(156)}
      </>
    ),
  },
  cl: {
    name: "Moai of Rapa Nui",
    city: "Easter Island",
    ...americas,
    sky: [...americas.sky],
    art: (
      <>
        <path d="M0 160 Q100 140 200 160 Z" fill={M} />
        <path
          d="M60 156 V94 Q60 68 80 66 Q94 66 96 78 L100 98 L94 100 V112 Q94 120 86 122 V156 Z"
          fill={S}
        />
        <path
          d="M108 156 V104 Q108 84 124 82 Q135 82 137 92 L140 108 L135 110 V120 Q135 126 128 128 V156 Z"
          fill={S}
        />
        <path d="M70 84 H92 M116 96 H134" stroke={L} strokeWidth="2" />
        <path
          d="M146 156 V116 Q146 102 156 100 Q164 100 166 108 L168 120 L164 122 V156 Z"
          fill={M}
        />
      </>
    ),
  },
};

export const getLandmark = (flag: string): Landmark => {
  const base = landmarks[flag] ?? landmarks.in;
  return { ...photos[flag], ...base, photo: base.photo ?? photos[flag]?.photo };
};
