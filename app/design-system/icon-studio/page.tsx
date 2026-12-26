"use client";

import * as React from "react";
import { Check, Copy, Download, Leaf as Flower2, Moon, Sun, Code2 } from "reicon-react";
import {
  HERBARIUM,
  ICON_PALETTES,
  buildProductIconSvg,
  type IconPalette,
} from "@/components/botanicals/herbarium";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderSvgToPngBlob(svgMarkup: string, size: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas context unavailable"));
        return;
      }
      ctx.drawImage(img, 0, 0, size, size);
      canvas.toBlob((blob) => {
        URL.revokeObjectURL(url);
        if (blob) resolve(blob);
        else reject(new Error("PNG encoding failed"));
      }, "image/png");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to rasterize SVG"));
    };
    img.src = url;
  });
}

export default function IconStudioPage() {
  const [specimenId, setSpecimenId] = React.useState<string>("olive-blossom");
  const [paletteId, setPaletteId] = React.useState<string>("deep-pine-blush");
  const [rounded, setRounded] = React.useState<boolean>(true);
  const [previewWall, setPreviewWall] = React.useState<"light" | "dark">("light");
  const [customSvgOpen, setCustomSvgOpen] = React.useState<boolean>(false);
  const [customInnerSvg, setCustomInnerSvg] = React.useState<string>("");
  const [copied, setCopied] = React.useState<boolean>(false);
  const [exporting, setExporting] = React.useState<boolean>(false);

  const specimen = React.useMemo(
    () => HERBARIUM.find((item) => item.id === specimenId) ?? HERBARIUM[0],
    [specimenId]
  );

  const palette: IconPalette = React.useMemo(
    () => ICON_PALETTES.find((item) => item.id === paletteId) ?? ICON_PALETTES[0],
    [paletteId]
  );

  const iconSvg = React.useMemo(
    () =>
      buildProductIconSvg({
        specimenId: specimen.id,
        palette,
        rounded,
        customInnerSvg: customSvgOpen ? customInnerSvg : undefined,
      }),
    [specimen.id, palette, rounded, customSvgOpen, customInnerSvg]
  );

  function handleSelectSpecimen(id: string) {
    setSpecimenId(id);
    setCustomSvgOpen(false);
    const match = HERBARIUM.find((s) => s.id === id);
    if (match) {
      setPaletteId(match.defaultPaletteId);
    }
  }

  async function handleCopySvg() {
    try {
      await navigator.clipboard.writeText(iconSvg);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in non-secure context
    }
  }

  function handleDownloadSvg() {
    const filePrefix = specimen.assignedTo
      ? specimen.assignedTo.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      : specimen.id;
    triggerDownload(
      new Blob([iconSvg], { type: "image/svg+xml;charset=utf-8" }),
      `${filePrefix}-icon.svg`
    );
  }

  async function handleExportPack() {
    setExporting(true);
    try {
      const fullBleedSvg = buildProductIconSvg({
        specimenId: specimen.id,
        palette,
        rounded: false,
        customInnerSvg: customSvgOpen ? customInnerSvg : undefined,
      });

      triggerDownload(new Blob([iconSvg], { type: "image/svg+xml;charset=utf-8" }), "icon.svg");

      const pngTargets: Array<{ svg: string; size: number; filename: string }> = [
        { svg: iconSvg, size: 512, filename: "icon-512.png" },
        { svg: iconSvg, size: 192, filename: "icon-192.png" },
        { svg: fullBleedSvg, size: 180, filename: "apple-touch-icon.png" },
        { svg: iconSvg, size: 32, filename: "favicon-32.png" },
      ];

      for (const target of pngTargets) {
        const blob = await renderSvgToPngBlob(target.svg, target.size);
        triggerDownload(blob, target.filename);
      }
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="space-y-8 pb-28 md:pb-12">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="font-cooper text-2xl sm:text-3xl font-normal text-foreground tracking-tight">
          Botanical Icon Studio
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Engraved botanical marks for Kohl products. Pick a specimen from the studio herbarium, pair it with brand tokens, and export a ready-to-drop icon pack.
        </p>
      </header>

      {/* Editorial Context Sentence */}
      <p className="text-sm text-foreground">
        <span className="font-semibold">{specimen.name}</span>{" "}
        <span className="italic text-muted-foreground">({specimen.latinName})</span>
        {" · "}
        <span className="text-muted-foreground">
          {specimen.assignedTo ? `Assigned to ${specimen.assignedTo}` : "Unclaimed specimen"}
        </span>
        {" · "}
        <span className="text-muted-foreground">{palette.name}</span>
      </p>

      {/* Primary Focal Surface: Studio Workbench */}
      <Card variant="default" className="p-5 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Live Multi-Scale Preview */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span className="text-xs text-muted-foreground">
                Live scale preview
              </span>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setRounded((prev) => !prev)}
                >
                  {rounded ? "Squircle (rx 112)" : "Full bleed"}
                </Button>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="outline"
                  aria-label="Toggle preview surface"
                  onClick={() => setPreviewWall((prev) => (prev === "light" ? "dark" : "light"))}
                >
                  <Icon icon={previewWall === "light" ? Moon : Sun} size="sm" />
                </Button>
              </div>
            </div>

            {/* Preview Stage */}
            <div
              className={cn(
                "rounded-xl border border-border/70 p-6 sm:p-8 transition-colors space-y-6",
                previewWall === "dark"
                  ? "bg-pine-950 text-pine-50"
                  : "bg-pine-50/70 text-pine-900"
              )}
            >
              {/* Hero + App sizes */}
              <div className="flex flex-wrap items-end justify-center sm:justify-start gap-6 sm:gap-8">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className="size-36 sm:size-40 overflow-hidden shadow-md [&_svg]:size-full [&_svg]:block"
                    style={{ borderRadius: rounded ? "21.875%" : "0px" }}
                    dangerouslySetInnerHTML={{ __html: iconSvg }}
                  />
                  <span className="text-xs opacity-70">512px</span>
                </div>

                <div className="flex items-end gap-5">
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="size-16 overflow-hidden shadow-sm [&_svg]:size-full [&_svg]:block"
                      style={{ borderRadius: rounded ? "21.875%" : "0px" }}
                      dangerouslySetInnerHTML={{ __html: iconSvg }}
                    />
                    <span className="text-xs opacity-70">64px iOS</span>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="size-8 overflow-hidden shadow-xs [&_svg]:size-full [&_svg]:block"
                      style={{ borderRadius: rounded ? "21.875%" : "0px" }}
                      dangerouslySetInnerHTML={{ __html: iconSvg }}
                    />
                    <span className="text-xs opacity-70">32px</span>
                  </div>
                </div>
              </div>

              {/* 16px Browser Tab Strip */}
              <div className="pt-4 border-t border-current/10 space-y-2">
                <div className="text-xs opacity-70">16px browser tab</div>
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className={cn(
                      "inline-flex items-center gap-2 px-3 py-1.5 rounded-t-lg border text-xs",
                      previewWall === "dark"
                        ? "bg-pine-900 border-pine-700/60 text-pine-50"
                        : "bg-card border-border text-foreground"
                    )}
                  >
                    <div
                      className="size-4 shrink-0 overflow-hidden [&_svg]:size-full [&_svg]:block"
                      style={{ borderRadius: rounded ? "21.875%" : "0px" }}
                      dangerouslySetInnerHTML={{ __html: iconSvg }}
                    />
                    <span>{specimen.assignedTo ?? specimen.name}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Palette & Export Controls */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2.5">
              <div className="text-sm font-medium text-foreground">Token palette</div>
              <div className="grid grid-cols-2 gap-2">
                {ICON_PALETTES.map((item) => {
                  const selected = item.id === palette.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPaletteId(item.id)}
                      className={cn(
                        "flex items-center gap-2.5 px-3 py-2.5 min-h-[44px] rounded-[var(--radius)] border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected
                          ? "border-primary bg-muted/60 text-foreground"
                          : "border-border/70 bg-transparent text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                      )}
                    >
                      <span
                        className="size-5 rounded-full shrink-0 border border-black/15 flex items-center justify-center"
                        style={{ backgroundColor: item.bg }}
                      >
                        <span
                          className="size-2 rounded-full"
                          style={{ backgroundColor: item.fg }}
                        />
                      </span>
                      <span className="text-xs font-medium leading-tight truncate">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {specimen.notes}
            </p>

            {/* Export Actions (1 primary Pine button + secondary outlines, matching size="sm") */}
            <div className="pt-2 border-t border-border/60 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  size="sm"
                  variant="default"
                  loading={exporting}
                  onClick={handleExportPack}
                >
                  <Icon icon={Download} size="sm" />
                  Export icon pack
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleDownloadSvg}
                >
                  Download SVG
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={handleCopySvg}
                >
                  <Icon icon={copied ? Check : Copy} size="sm" />
                  {copied ? "Copied" : "Copy SVG"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Pack downloads <code className="text-foreground">icon.svg</code>,{" "}
                <code className="text-foreground">icon-512.png</code>,{" "}
                <code className="text-foreground">icon-192.png</code>,{" "}
                <code className="text-foreground">apple-touch-icon.png</code>, and{" "}
                <code className="text-foreground">favicon-32.png</code>.
              </p>
            </div>

            {/* Optional Custom SVG Path Tester */}
            <div className="pt-2 border-t border-border/60 space-y-2.5">
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setCustomSvgOpen((prev) => !prev)}
                className="px-0 hover:bg-transparent text-muted-foreground hover:text-foreground"
              >
                <Icon icon={Code2} size="sm" />
                {customSvgOpen ? "Hide custom SVG path" : "Test a custom 512×512 SVG path"}
              </Button>
              {customSvgOpen && (
                <Textarea
                  value={customInnerSvg}
                  onChange={(e) => setCustomInnerSvg(e.target.value)}
                  placeholder='<path d="M256 120 ..." stroke-width="9" fill="none" />'
                  className="font-mono text-xs min-h-[88px]"
                />
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Starter Herbarium Shelf (Directly on Canvas with Hairline Dividers) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-cooper text-xl sm:text-2xl font-normal text-foreground">
            Starter Herbarium
          </h2>
          <span className="text-xs text-muted-foreground">
            {HERBARIUM.length} specimens · Click any plant to load into the studio
          </span>
        </div>

        <div className="border-t border-border/60 divide-y divide-border/60">
          {HERBARIUM.map((item) => {
            const itemPalette =
              ICON_PALETTES.find((p) => p.id === item.defaultPaletteId) ?? ICON_PALETTES[0];
            const isSelected = item.id === specimen.id && !customSvgOpen;
            const thumbSvg = buildProductIconSvg({
              specimenId: item.id,
              palette: itemPalette,
              rounded: true,
            });

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSpecimen(item.id)}
                className={cn(
                  "w-full flex items-center justify-between gap-4 py-3.5 px-3 -mx-3 rounded-lg text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "bg-muted/70"
                    : "hover:bg-muted/35"
                )}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="size-11 rounded-[21.875%] overflow-hidden shrink-0 shadow-2xs [&_svg]:size-full [&_svg]:block"
                    dangerouslySetInnerHTML={{ __html: thumbSvg }}
                  />
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-sm font-medium text-foreground">
                        {item.name}
                      </span>
                      <span className="text-xs italic text-muted-foreground">
                        {item.latinName}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {item.assignedTo ? `Assigned to ${item.assignedTo}` : "Unclaimed · Ready for next product"}
                    </p>
                  </div>
                </div>

                <Icon
                  icon={Flower2}
                  size="sm"
                  className={cn(
                    "shrink-0 transition-opacity",
                    isSelected ? "text-primary opacity-100" : "opacity-0"
                  )}
                />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
