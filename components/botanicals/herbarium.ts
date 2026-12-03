import { BRAND_FLOWER_CORE_PATH, BRAND_FLOWER_OUTER_PATH } from "./brand-flower-path";

export interface IconPalette {
  id: string;
  name: string;
  tier: "brand" | "companion";
  bg: string;
  fg: string;
  bgToken: string;
  fgToken: string;
  border?: string;
}

export interface BotanicalSpecimen {
  id: string;
  name: string;
  latinName: string;
  assignedTo?: string;
  defaultPaletteId: string;
  notes: string;
  /** Canonical stemless top-down engraved flower artwork (512x512 viewBox) */
  svg: (fg: string) => string;
}

export const ICON_PALETTES: IconPalette[] = [
  {
    id: "pine-cream",
    name: "Pine & Cream",
    tier: "brand",
    bg: "#005243",
    fg: "#F2F7F5",
    bgToken: "pine-600",
    fgToken: "pine-50",
  },
  {
    id: "deep-pine-blush",
    name: "Deep Pine & Blush",
    tier: "brand",
    bg: "#01201A",
    fg: "#FCD3D6",
    bgToken: "pine-800",
    fgToken: "crimson-100",
  },
  {
    id: "blush-crimson",
    name: "Blush & Deep Crimson",
    tier: "brand",
    bg: "#FCD3D6",
    fg: "#420009",
    bgToken: "crimson-100",
    fgToken: "crimson-800",
  },
  {
    id: "crimson-blush",
    name: "Deep Crimson & Blush",
    tier: "brand",
    bg: "#420009",
    fg: "#FCD3D6",
    bgToken: "crimson-800",
    fgToken: "crimson-100",
  },
  {
    id: "cream-pine",
    name: "Cream & Deep Pine",
    tier: "brand",
    bg: "#F2F7F5",
    fg: "#01201A",
    bgToken: "pine-50",
    fgToken: "pine-800",
    border: "rgba(1, 32, 26, 0.14)",
  },
  {
    id: "pine-mint",
    name: "Deep Pine & Mint",
    tier: "brand",
    bg: "#01201A",
    fg: "#A8DFD1",
    bgToken: "pine-800",
    fgToken: "pine-100",
  },
  {
    id: "charcoal-white",
    name: "Charcoal & White",
    tier: "brand",
    bg: "#151E1D",
    fg: "#FFFFFF",
    bgToken: "neutral-800",
    fgToken: "white",
  },
  {
    id: "deep-pine-ochre",
    name: "Deep Pine & Ochre",
    tier: "companion",
    bg: "#01201A",
    fg: "#E9C87B",
    bgToken: "pine-800",
    fgToken: "ochre",
  },
  {
    id: "slate-ice",
    name: "Deep Slate & Mist",
    tier: "companion",
    bg: "#1B2E36",
    fg: "#D8E7EC",
    bgToken: "slate",
    fgToken: "mist",
  },
];

function radial(count: number, offsetDeg: number, renderItem: (angle: number, index: number) => string): string {
  return Array.from({ length: count }, (_, i) => {
    const angle = offsetDeg + (360 / count) * i;
    return `<g transform="rotate(${angle} 256 256)">${renderItem(angle, i)}</g>`;
  }).join("");
}

export const HERBARIUM: BotanicalSpecimen[] = [
  {
    id: "chrysanthemum",
    name: "Chrysanthemum",
    latinName: "Chrysanthemum indicum",
    assignedTo: "kohl.design",
    defaultPaletteId: "pine-cream",
    notes: "Parent studio mark. Always uses the original BrandFlower geometry untouched.",
    svg: (fg) => `
      <g transform="translate(71.68, 71.68) scale(0.72)" fill="${fg}">
        <path fill-rule="evenodd" clip-rule="evenodd" d="${BRAND_FLOWER_OUTER_PATH}"/>
        <path d="${BRAND_FLOWER_CORE_PATH}"/>
      </g>
    `,
  },
  {
    id: "olive-blossom",
    name: "Olive Blossom",
    latinName: "Olea europaea",
    assignedTo: "Köhlisar",
    defaultPaletteId: "deep-pine-blush",
    notes: "Top-down 4-petal culinary olive bloom with delicate diagonal sepals and centered stamen ring.",
    svg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${radial(4, 45, () => `
          <path d="M256 210C240 162 242 126 256 102C270 126 272 162 256 210Z" stroke-width="6.5" opacity="0.62"/>
        `)}
        ${radial(4, 0, () => `
          <path d="M256 214C204 196 196 112 256 76C316 112 308 196 256 214Z" stroke-width="9"/>
          <path d="M256 214V112" stroke-width="4.5" opacity="0.62"/>
        `)}
        <circle cx="256" cy="256" r="42" stroke-width="8.5"/>
        <circle cx="256" cy="256" r="14" stroke-width="6" opacity="0.75"/>
      </g>
    `,
  },
  {
    id: "night-poppy",
    name: "Night Poppy",
    latinName: "Papaver somniferum",
    assignedTo: "Kohlala",
    defaultPaletteId: "blush-crimson",
    notes: "Side-profile evening poppy blossom without a stem, centered cleanly for calm sleep and family tools.",
    svg: (fg) => `
      <g transform="translate(256 256) scale(1.12) translate(-256 -192)" stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M256 274C190 270 160 214 178 152C212 174 234 206 256 242" stroke-width="8.5"/>
        <path d="M256 274C322 270 352 214 334 152C300 174 278 206 256 242" stroke-width="8.5"/>
        <path d="M256 274C210 246 210 152 256 102C302 152 302 246 256 274Z" stroke-width="8.5"/>
        <path d="M256 274C172 284 118 252 108 202C156 206 202 228 256 274Z" stroke-width="7.5" opacity="0.75"/>
        <path d="M256 274C340 284 394 252 404 202C356 206 310 228 256 274Z" stroke-width="7.5" opacity="0.75"/>
        <path d="M256 266V138" stroke-width="4.5" opacity="0.55"/>
      </g>
    `,
  },
  {
    id: "quill-leaf",
    name: "Quill Leaf",
    latinName: "Pteridium aquilinum",
    assignedTo: "Kohlio",
    defaultPaletteId: "charcoal-white",
    notes: "Editorial feather-leaf with a short quill nib bridging writing, reading, and botanical craft.",
    svg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M134 390C196 312 278 214 378 114" stroke-width="10"/>
        <path d="M166 350C140 276 188 174 294 126C326 112 354 110 378 114C378 148 366 198 338 244C296 312 228 350 166 350Z" stroke-width="9"/>
        <path d="M214 294L172 268" stroke-width="5.5" opacity="0.72"/>
        <path d="M252 248L202 216" stroke-width="5.5" opacity="0.72"/>
        <path d="M292 202L244 174" stroke-width="5.5" opacity="0.72"/>
        <path d="M328 162L292 142" stroke-width="5.5" opacity="0.72"/>
        <path d="M256 244L300 258" stroke-width="5.5" opacity="0.72"/>
        <path d="M296 198L334 210" stroke-width="5.5" opacity="0.72"/>
        <path d="M216 292L258 308" stroke-width="5.5" opacity="0.72"/>
      </g>
    `,
  },
  {
    id: "water-lily",
    name: "Water Lily",
    latinName: "Nymphaea alba",
    assignedTo: "kohl-canvas",
    defaultPaletteId: "cream-pine",
    notes: "Architectural top-down 8-petal layered lotus bloom with crisp geometric symmetry.",
    svg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${radial(8, 22.5, () => `
          <path d="M232 206C216 154 228 106 256 80C284 106 296 154 280 206" stroke-width="7.5" opacity="0.68"/>
        `)}
        ${radial(8, 0, () => `
          <path d="M256 212C222 178 224 122 256 86C288 122 290 178 256 212Z" stroke-width="8.5"/>
          <path d="M256 206V122" stroke-width="4" opacity="0.55"/>
        `)}
        <circle cx="256" cy="256" r="44" stroke-width="8.5"/>
        <circle cx="256" cy="256" r="18" stroke-width="5.5" opacity="0.72"/>
      </g>
    `,
  },
  {
    id: "wood-anemone",
    name: "Wood Anemone",
    latinName: "Anemone nemorosa",
    defaultPaletteId: "deep-pine-ochre",
    notes: "Scandinavian 6-petal vitsippa bloom with gentle oval petals and fine stamen rays. Unclaimed specimen.",
    svg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${radial(6, 0, () => `
          <path d="M226 210C194 166 206 86 256 78C306 86 318 166 286 210" stroke-width="8.5"/>
          <path d="M256 204V112" stroke-width="4.5" opacity="0.6"/>
        `)}
        <circle cx="256" cy="256" r="48" stroke-width="8"/>
        ${radial(12, 15, () => `<line x1="256" y1="218" x2="256" y2="236" stroke-width="4.5" opacity="0.7"/>`)}
        <circle cx="256" cy="256" r="16" stroke-width="6"/>
      </g>
    `,
  },
  {
    id: "wild-rose",
    name: "Wild Rose",
    latinName: "Rosa canina",
    defaultPaletteId: "pine-mint",
    notes: "Nordic 5-petal dog-rose with heart-notched petals and delicate center crown. Unclaimed specimen.",
    svg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${radial(5, 0, () => `
          <path d="M222 214C178 176 178 102 224 84C240 78 250 92 256 102C262 92 272 78 288 84C334 102 334 176 290 214" stroke-width="8.5"/>
          <path d="M256 206V122" stroke-width="4.5" opacity="0.6"/>
        `)}
        <circle cx="256" cy="256" r="46" stroke-width="8.5"/>
        <circle cx="256" cy="256" r="22" stroke-width="5" opacity="0.65"/>
      </g>
    `,
  },
  {
    id: "star-magnolia",
    name: "Star Magnolia",
    latinName: "Magnolia stellata",
    defaultPaletteId: "slate-ice",
    notes: "Slender 12-petal radial star bloom with crisp architectural balance. Unclaimed specimen.",
    svg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${radial(12, 0, () => `
          <path d="M256 218C234 174 236 112 256 76C276 112 278 174 256 218Z" stroke-width="7.5"/>
        `)}
        <circle cx="256" cy="256" r="38" stroke-width="8"/>
        <circle cx="256" cy="256" r="14" stroke-width="5.5" opacity="0.72"/>
      </g>
    `,
  },
  {
    id: "camellia",
    name: "Camellia",
    latinName: "Camellia japonica",
    defaultPaletteId: "pine-cream",
    notes: "Layered concentric rounded petals spiraling around a calm central ring. Unclaimed specimen.",
    svg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${radial(6, 30, () => `
          <path d="M196 196C188 124 222 80 256 80C290 80 324 124 316 196" stroke-width="8" opacity="0.7"/>
        `)}
        ${radial(6, 0, () => `
          <path d="M214 218C198 156 224 114 256 114C288 114 314 156 298 218" stroke-width="8.5"/>
        `)}
        <circle cx="256" cy="256" r="54" stroke-width="8.5"/>
        <circle cx="256" cy="256" r="24" stroke-width="6" opacity="0.72"/>
      </g>
    `,
  },
  {
    id: "clover-rosette",
    name: "Clover Rosette",
    latinName: "Trifolium repens",
    defaultPaletteId: "blush-crimson",
    notes: "Stemless four-petal heart rosette with fine radial ribs. Ideal for games or auctions. Unclaimed specimen.",
    svg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${radial(4, 0, () => `
          <path d="M256 244C214 192 186 118 228 90C248 78 256 102 256 112C256 102 264 78 284 90C326 118 298 192 256 244Z" stroke-width="8.5"/>
          <path d="M256 238V134" stroke-width="4.5" opacity="0.62"/>
        `)}
        <circle cx="256" cy="256" r="22" stroke-width="7.5"/>
      </g>
    `,
  },
];

export interface BuildIconOptions {
  specimenId: string;
  palette: IconPalette;
  rounded?: boolean;
  customInnerSvg?: string;
}

export function buildProductIconSvg({
  specimenId,
  palette,
  rounded = true,
  customInnerSvg,
}: BuildIconOptions): string {
  const specimen = HERBARIUM.find((s) => s.id === specimenId) ?? HERBARIUM[0];
  const inner = customInnerSvg?.trim()
    ? `<g fill="${palette.fg}" stroke="${palette.fg}">${customInnerSvg.trim()}</g>`
    : specimen.svg(palette.fg);

  const rxAttr = rounded ? ' rx="112"' : "";
  const border = palette.border
    ? `<rect x="4" y="4" width="504" height="504"${rounded ? ' rx="108"' : ""} fill="none" stroke="${palette.border}" stroke-width="8"/>`
    : "";

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" fill="none">`,
    `  <rect width="512" height="512"${rxAttr} fill="${palette.bg}"/>`,
    `  ${inner.trim()}`,
    border ? `  ${border}` : "",
    `</svg>`,
  ]
    .filter(Boolean)
    .join("\n");
}
