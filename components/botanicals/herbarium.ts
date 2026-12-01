import { BRAND_FLOWER_CORE_PATH, BRAND_FLOWER_OUTER_PATH } from "./brand-flower-path";

export type BotanicalCut = "display" | "micro";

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
  /** High-detail engraved linework for 48px-512px display & app icons (512x512 viewBox) */
  displaySvg: (fg: string) => string;
  /** Bold solid silhouette for 16px-32px favicons & browser tabs (512x512 viewBox) */
  microSvg: (fg: string) => string;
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

export const HERBARIUM: BotanicalSpecimen[] = [
  {
    id: "chrysanthemum",
    name: "Chrysanthemum",
    latinName: "Chrysanthemum indicum",
    assignedTo: "kohl.design",
    defaultPaletteId: "pine-cream",
    notes: "Parent studio mark. Always uses the original BrandFlower geometry untouched.",
    displaySvg: (fg) => `
      <g transform="translate(71.68, 71.68) scale(0.72)" fill="${fg}">
        <path fill-rule="evenodd" clip-rule="evenodd" d="${BRAND_FLOWER_OUTER_PATH}"/>
        <path d="${BRAND_FLOWER_CORE_PATH}"/>
      </g>
    `,
    microSvg: (fg) => `
      <g transform="translate(71.68, 71.68) scale(0.72)" fill="${fg}">
        <path fill-rule="evenodd" clip-rule="evenodd" d="${BRAND_FLOWER_OUTER_PATH}"/>
        <path d="${BRAND_FLOWER_CORE_PATH}"/>
      </g>
    `,
  },
  {
    id: "olive-sprig",
    name: "Olive Sprig",
    latinName: "Olea europaea",
    assignedTo: "Köhlisar",
    defaultPaletteId: "deep-pine-blush",
    notes: "Culinary botanical sprig with paired leaves and central veins.",
    displaySvg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M164 402C206 318 266 232 348 114" stroke-width="10"/>
        <path d="M222 314C164 302 140 252 158 210C204 216 236 258 222 314Z" stroke-width="9"/>
        <path d="M248 272C308 276 348 242 354 196C306 188 264 220 248 272Z" stroke-width="9"/>
        <path d="M286 204C234 186 218 140 240 102C282 114 306 156 286 204Z" stroke-width="9"/>
        <path d="M318 156C360 156 388 130 390 96C352 94 324 118 318 156Z" stroke-width="9"/>
        <path d="M194 352C250 358 288 332 298 288C250 282 212 306 194 352Z" stroke-width="9"/>
        <line x1="222" y1="314" x2="170" y2="228" stroke-width="5" opacity="0.65"/>
        <line x1="248" y1="272" x2="334" y2="210" stroke-width="5" opacity="0.65"/>
        <line x1="286" y1="204" x2="250" y2="120" stroke-width="5" opacity="0.65"/>
        <line x1="194" y1="352" x2="278" y2="302" stroke-width="5" opacity="0.65"/>
      </g>
    `,
    microSvg: (fg) => `
      <g fill="${fg}">
        <path d="M158 406C202 316 264 228 348 112" stroke="${fg}" stroke-width="24" stroke-linecap="round" fill="none"/>
        <path d="M222 314C158 302 134 250 154 204C204 210 238 256 222 314Z"/>
        <path d="M248 272C312 276 354 240 360 192C308 184 264 218 248 272Z"/>
        <path d="M286 204C230 184 214 136 238 96C284 108 308 154 286 204Z"/>
        <path d="M318 154C364 154 394 126 396 90C354 88 324 114 318 154Z"/>
        <path d="M194 354C254 360 294 332 304 286C252 280 212 304 194 354Z"/>
      </g>
    `,
  },
  {
    id: "night-poppy",
    name: "Night Poppy",
    latinName: "Papaver somniferum",
    assignedTo: "Kohlala",
    defaultPaletteId: "blush-crimson",
    notes: "Soft symmetrical evening blossom suited for calm sleep and family tools.",
    displaySvg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M256 414V274" stroke-width="10"/>
        <path d="M256 274C190 270 160 214 178 152C212 174 234 206 256 242" stroke-width="9"/>
        <path d="M256 274C322 270 352 214 334 152C300 174 278 206 256 242" stroke-width="9"/>
        <path d="M256 274C210 246 210 152 256 102C302 152 302 246 256 274Z" stroke-width="9"/>
        <path d="M256 274C172 284 118 252 108 202C156 206 202 228 256 274Z" stroke-width="8" opacity="0.75"/>
        <path d="M256 274C340 284 394 252 404 202C356 206 310 228 256 274Z" stroke-width="8" opacity="0.75"/>
        <path d="M256 266V138" stroke-width="4.5" opacity="0.55"/>
        <path d="M256 354C226 338 204 344 190 362" stroke-width="8"/>
        <path d="M256 336C286 320 308 326 322 344" stroke-width="8"/>
      </g>
    `,
    microSvg: (fg) => `
      <g fill="${fg}">
        <path d="M256 286C166 286 110 250 102 194C144 192 178 206 202 226C174 186 172 140 194 112C222 128 242 154 256 184C270 154 290 128 318 112C340 140 338 186 310 226C334 206 368 192 410 194C402 250 346 286 256 286Z"/>
        <path d="M256 274C214 234 218 144 256 96C294 144 298 234 256 274Z"/>
        <rect x="242" y="274" width="28" height="142" rx="14"/>
      </g>
    `,
  },
  {
    id: "quill-leaf",
    name: "Quill Leaf",
    latinName: "Pteridium aquilinum",
    assignedTo: "Kohl Quotes",
    defaultPaletteId: "crimson-blush",
    notes: "Editorial feather-leaf silhouette bridging writing, reading, and botanical craft.",
    displaySvg: (fg) => `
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
    microSvg: (fg) => `
      <g fill="${fg}">
        <path d="M164 352C136 274 186 168 296 120C328 106 358 104 384 110C384 146 372 200 340 248C296 316 226 354 164 352Z"/>
        <path d="M128 394L214 304" stroke="${fg}" stroke-width="26" stroke-linecap="round"/>
      </g>
    `,
  },
  {
    id: "ginkgo-fan",
    name: "Ginkgo Fan",
    latinName: "Ginkgo biloba",
    assignedTo: "kohl-canvas",
    defaultPaletteId: "cream-pine",
    notes: "Architectural twin-lobed fan leaf with radial venation.",
    displaySvg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M256 410V284" stroke-width="10"/>
        <path d="M256 284C172 284 114 226 116 142C164 128 214 142 246 178L256 120L266 178C298 142 348 128 396 142C398 226 340 284 256 284Z" stroke-width="9"/>
        <path d="M256 284L154 168" stroke-width="5" opacity="0.7"/>
        <path d="M256 284L194 152" stroke-width="5" opacity="0.7"/>
        <path d="M256 284L228 164" stroke-width="5" opacity="0.7"/>
        <path d="M256 284L284 164" stroke-width="5" opacity="0.7"/>
        <path d="M256 284L318 152" stroke-width="5" opacity="0.7"/>
        <path d="M256 284L358 168" stroke-width="5" opacity="0.7"/>
      </g>
    `,
    microSvg: (fg) => `
      <g fill="${fg}">
        <path d="M256 290C166 290 106 230 108 138C160 122 214 138 246 176L256 118L266 176C298 138 352 122 404 138C406 230 346 290 256 290Z"/>
        <rect x="242" y="276" width="28" height="138" rx="14"/>
      </g>
    `,
  },
  {
    id: "fig-leaf",
    name: "Fig Leaf",
    latinName: "Ficus carica",
    defaultPaletteId: "deep-pine-ochre",
    notes: "Sculpted five-lobed leaf with bold botanical geometry. Unclaimed specimen.",
    displaySvg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M256 414V142" stroke-width="9"/>
        <path d="M256 342C210 346 164 334 154 294C146 264 170 250 184 244C144 236 122 204 134 170C146 138 182 138 206 160C202 124 222 96 256 96C290 96 310 124 306 160C330 138 366 138 378 170C390 204 368 236 328 244C342 250 366 264 358 294C348 334 302 346 256 342Z" stroke-width="9"/>
        <path d="M256 286L172 190" stroke-width="5.5" opacity="0.7"/>
        <path d="M256 286L340 190" stroke-width="5.5" opacity="0.7"/>
        <path d="M256 318L192 296" stroke-width="5.5" opacity="0.7"/>
        <path d="M256 318L320 296" stroke-width="5.5" opacity="0.7"/>
      </g>
    `,
    microSvg: (fg) => `
      <g fill="${fg}">
        <path d="M256 348C208 352 158 338 148 296C140 264 166 248 180 242C138 234 114 200 128 164C140 130 180 130 206 154C202 116 222 88 256 88C290 88 310 116 306 154C332 130 372 130 384 164C398 200 374 234 332 242C346 248 372 264 364 296C354 338 304 352 256 348Z"/>
        <rect x="242" y="334" width="28" height="84" rx="14"/>
      </g>
    `,
  },
  {
    id: "fern-frond",
    name: "Fern Frond",
    latinName: "Dryopteris filix-mas",
    defaultPaletteId: "pine-mint",
    notes: "Tapering symmetrical woodland frond. Unclaimed specimen.",
    displaySvg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M256 414C254 316 254 214 256 102" stroke-width="9"/>
        <path d="M256 348C204 348 162 332 148 312C174 298 214 304 256 322" stroke-width="8"/>
        <path d="M256 348C308 348 350 332 364 312C338 298 298 304 256 322" stroke-width="8"/>
        <path d="M256 290C208 290 170 274 158 254C184 242 218 248 256 266" stroke-width="8"/>
        <path d="M256 290C304 290 342 274 354 254C328 242 294 248 256 266" stroke-width="8"/>
        <path d="M256 234C214 234 182 220 174 202C196 192 224 198 256 214" stroke-width="8"/>
        <path d="M256 234C298 234 330 220 338 202C316 192 288 198 256 214" stroke-width="8"/>
        <path d="M256 182C224 182 200 170 194 156C212 148 232 152 256 166" stroke-width="7.5"/>
        <path d="M256 182C288 182 312 170 318 156C300 148 280 152 256 166" stroke-width="7.5"/>
        <path d="M256 138C236 136 224 126 222 114C236 108 246 112 256 122C266 112 276 108 290 114C288 126 276 136 256 138Z" stroke-width="7"/>
      </g>
    `,
    microSvg: (fg) => `
      <g fill="${fg}">
        <rect x="244" y="102" width="24" height="314" rx="12"/>
        <path d="M256 352C198 352 152 332 138 308C170 292 214 300 256 320C298 300 342 292 374 308C360 332 314 352 256 352Z"/>
        <path d="M256 286C202 286 162 268 150 246C180 232 218 240 256 258C294 240 332 232 362 246C350 268 310 286 256 286Z"/>
        <path d="M256 224C210 224 176 208 168 188C194 176 224 182 256 198C288 182 318 176 344 188C336 208 302 224 256 224Z"/>
        <path d="M256 166C222 166 196 152 192 136C212 126 234 132 256 144C278 132 300 126 320 136C316 152 290 166 256 166Z"/>
      </g>
    `,
  },
  {
    id: "oak-acorn",
    name: "Oak Acorn",
    latinName: "Quercus robur",
    defaultPaletteId: "slate-ice",
    notes: "Grounded Nordic seed mark with cross-hatched cupule. Great for finance, vault, or archive tools.",
    displaySvg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M256 142C256 114 272 98 296 94" stroke-width="10"/>
        <path d="M150 222C150 164 198 134 256 134C314 134 362 164 362 222H150Z" stroke-width="9"/>
        <path d="M174 222V284C174 344 214 388 256 410C298 388 338 344 338 284V222" stroke-width="9"/>
        <path d="M182 178L222 222" stroke-width="5" opacity="0.65"/>
        <path d="M214 146L278 222" stroke-width="5" opacity="0.65"/>
        <path d="M262 138L332 222" stroke-width="5" opacity="0.65"/>
        <path d="M330 178L290 222" stroke-width="5" opacity="0.65"/>
        <path d="M298 146L234 222" stroke-width="5" opacity="0.65"/>
        <path d="M250 138L180 222" stroke-width="5" opacity="0.65"/>
        <path d="M256 266V366" stroke-width="5" opacity="0.45"/>
      </g>
    `,
    microSvg: (fg) => `
      <g fill="${fg}">
        <path d="M256 142C256 114 274 98 298 94" stroke="${fg}" stroke-width="24" stroke-linecap="round" fill="none"/>
        <path d="M142 222C142 160 192 128 256 128C320 128 370 160 370 222H142Z"/>
        <path d="M168 242H344V286C344 348 302 392 256 416C210 392 168 348 168 286V242Z"/>
      </g>
    `,
  },
  {
    id: "pine-cone",
    name: "Pine Cone",
    latinName: "Pinus sylvestris",
    defaultPaletteId: "pine-cream",
    notes: "Layered Scandinavian pine scales. Natural fit for system utilities and core tools.",
    displaySvg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M256 112V88" stroke-width="10"/>
        <path d="M256 112C200 132 162 204 162 276C162 344 204 396 256 414C308 396 350 344 350 276C350 204 312 132 256 112Z" stroke-width="9"/>
        <path d="M188 184C212 206 234 214 256 214C278 214 300 206 324 184" stroke-width="7"/>
        <path d="M168 248C198 274 228 286 256 286C284 286 314 274 344 248" stroke-width="7"/>
        <path d="M174 314C202 338 230 348 256 348C282 348 310 338 338 314" stroke-width="7"/>
        <path d="M214 140C234 198 244 274 214 378" stroke-width="5.5" opacity="0.65"/>
        <path d="M298 140C278 198 268 274 298 378" stroke-width="5.5" opacity="0.65"/>
        <path d="M256 118V408" stroke-width="5.5" opacity="0.65"/>
      </g>
    `,
    microSvg: (fg) => `
      <g fill="${fg}">
        <rect x="244" y="84" width="24" height="44" rx="12"/>
        <path d="M256 112C194 134 156 206 156 278C156 348 200 400 256 420C312 400 356 348 356 278C356 206 318 134 256 112Z"/>
      </g>
    `,
  },
  {
    id: "clover",
    name: "Clover",
    latinName: "Trifolium repens",
    defaultPaletteId: "blush-crimson",
    notes: "Playful four-leaf botanical emblem. Ideal for games, quizzes, or auctions.",
    displaySvg: (fg) => `
      <g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M256 254C256 318 272 372 310 412" stroke-width="9.5"/>
        <path d="M256 246C222 198 196 134 232 108C250 96 256 118 256 126C256 118 262 96 280 108C316 134 290 198 256 246Z" stroke-width="8.5"/>
        <path d="M256 262C222 310 196 374 232 400C250 412 256 390 256 382C256 390 262 412 280 400C316 374 290 310 256 262Z" stroke-width="8.5"/>
        <path d="M248 254C200 220 136 194 110 230C98 248 120 254 128 254C120 254 98 260 110 278C136 314 200 288 248 254Z" stroke-width="8.5"/>
        <path d="M264 254C312 220 376 194 402 230C414 248 392 254 384 254C392 254 414 260 402 278C376 314 312 288 264 254Z" stroke-width="8.5"/>
        <path d="M256 246V154" stroke-width="4.5" opacity="0.6"/>
        <path d="M256 262V354" stroke-width="4.5" opacity="0.6"/>
        <path d="M248 254H156" stroke-width="4.5" opacity="0.6"/>
        <path d="M264 254H356" stroke-width="4.5" opacity="0.6"/>
      </g>
    `,
    microSvg: (fg) => `
      <g fill="${fg}">
        <path d="M256 246C216 194 188 124 228 96C248 82 256 108 256 118C256 108 264 82 284 96C324 124 296 194 256 246Z"/>
        <path d="M256 262C216 314 188 384 228 412C248 426 256 400 256 390C256 400 264 426 284 412C324 384 296 314 256 262Z"/>
        <path d="M248 254C196 214 126 186 98 226C84 246 110 254 120 254C110 254 84 262 98 282C126 322 196 294 248 254Z"/>
        <path d="M264 254C316 214 386 186 414 226C428 246 402 254 392 254C402 254 428 262 414 282C386 322 316 294 264 254Z"/>
      </g>
    `,
  },
];

export interface BuildIconOptions {
  specimenId: string;
  palette: IconPalette;
  cut: BotanicalCut;
  rounded?: boolean;
  customInnerSvg?: string;
}

export function buildProductIconSvg({
  specimenId,
  palette,
  cut,
  rounded = true,
  customInnerSvg,
}: BuildIconOptions): string {
  const specimen = HERBARIUM.find((s) => s.id === specimenId) ?? HERBARIUM[0];
  const inner = customInnerSvg?.trim()
    ? `<g fill="${palette.fg}" stroke="${palette.fg}">${customInnerSvg.trim()}</g>`
    : cut === "micro"
      ? specimen.microSvg(palette.fg)
      : specimen.displaySvg(palette.fg);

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
