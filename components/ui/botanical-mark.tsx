import * as React from "react";
import { HERBARIUM } from "@/components/botanicals/herbarium";
import { cn } from "@/lib/utils";

export interface BotanicalMarkProps extends React.SVGProps<SVGSVGElement> {
  specimen: string;
}

export function BotanicalMark({
  specimen,
  className = "size-8 text-emblem",
  ...props
}: BotanicalMarkProps) {
  const entry = HERBARIUM.find((item) => item.id === specimen) ?? HERBARIUM[0];
  const markup = entry.svg("currentColor");

  return (
    <svg
      width="512"
      height="512"
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      data-slot="botanical-mark"
      data-specimen={entry.id}
      className={cn(className)}
      aria-label={`${entry.name} botanical mark`}
      dangerouslySetInnerHTML={{ __html: markup }}
      {...props}
    />
  );
}
