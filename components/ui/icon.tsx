import * as React from "react";
import type {
  IconComponent as ReiconComponent,
  IconProps as ReiconProps,
  IconWeight,
} from "reicon-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Kohl Design System default icon specifications:
 * - Size: 20x20px
 * - Stroke width: 1.5px
 * - Weight: Outline
 */
export const DEFAULT_ICON_SIZE = 20;
export const DEFAULT_ICON_STROKE_WIDTH = 1.5;
export const DEFAULT_ICON_WEIGHT: IconWeight = "Outline";

export const ICON_SIZE_MAP: Record<string, number> = {
  xs: 14,
  sm: 16,
  default: 20,
  md: 20,
  lg: 24,
  xl: 28,
};

export type IconSize = keyof typeof ICON_SIZE_MAP | number | string;
export type { IconWeight };

export function resolveIconSize(size: IconSize | undefined): number | string {
  if (typeof size === "string" && size in ICON_SIZE_MAP) {
    return ICON_SIZE_MAP[size];
  }
  return size ?? DEFAULT_ICON_SIZE;
}

const iconVariants = cva("shrink-0 transition-colors duration-150 inline-block align-middle", {
  variants: {
    intent: {
      default: "text-current",
      primary: "text-primary dark:text-[#A8E3D2]",
      accent: "text-accent dark:text-[#FCD3D6]",
      muted: "text-muted-foreground",
      pine: "text-pine-800 dark:text-pine-200",
      crimson: "text-crimson-600 dark:text-crimson-300",
      white: "text-white",
    },
  },
  defaultVariants: {
    intent: "default",
  },
});

export interface IconProps
  extends Omit<ReiconProps, "ref" | "size">,
    VariantProps<typeof iconVariants> {
  icon: ReiconComponent;
  size?: IconSize;
  strokeWidth?: number | string;
  weight?: IconWeight;
}

/**
 * Standard Icon component for kohl.design.
 * Automatically defaults any Reicon icon to 20x20px, Outline weight, and 1.5px stroke width.
 * Supports unified size tiers ('xs', 'sm', 'default', 'lg', 'xl') or numeric pixel values.
 *
 * @example
 * ```tsx
 * import { Icon } from "@/components/ui/icon";
 * import { ArrowRight, Star } from "reicon-react";
 *
 * <Icon icon={ArrowRight} size="sm" />
 * <Icon icon={Star} intent="primary" weight="Filled" size={24} />
 * ```
 */
export const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  (
    {
      icon: Component,
      size = DEFAULT_ICON_SIZE,
      strokeWidth = DEFAULT_ICON_STROKE_WIDTH,
      weight = DEFAULT_ICON_WEIGHT,
      intent,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const resolvedSize = resolveIconSize(size);
    return (
      <Component
        ref={ref}
        size={resolvedSize}
        strokeWidth={strokeWidth}
        weight={weight}
        className={cn(iconVariants({ intent, className }))}
        style={{
          width: resolvedSize,
          height: resolvedSize,
          ...style,
        }}
        {...props}
      />
    );
  }
);

Icon.displayName = "Icon";

/**
 * Higher-Order Component factory to create pre-configured Reicon icons
 * with kohl.design standard defaults (20px, Outline weight, 1.5px stroke width).
 *
 * @example
 * ```tsx
 * import { createIcon } from "@/components/ui/icon";
 * import { ArrowRight } from "reicon-react";
 *
 * export const ArrowRightIcon = createIcon(ArrowRight);
 * // Usage: <ArrowRightIcon className="text-primary" />
 * ```
 */
export function createIcon(Component: ReiconComponent) {
  const WrappedIcon = React.forwardRef<
    SVGSVGElement,
    Omit<ReiconProps, "ref" | "size"> &
      VariantProps<typeof iconVariants> & {
        size?: IconSize;
        strokeWidth?: number | string;
        weight?: IconWeight;
      }
  >(
    (
      {
        size = DEFAULT_ICON_SIZE,
        strokeWidth = DEFAULT_ICON_STROKE_WIDTH,
        weight = DEFAULT_ICON_WEIGHT,
        intent,
        className,
        style,
        ...props
      },
      ref
    ) => {
      const resolvedSize = resolveIconSize(size);
      return (
        <Component
          ref={ref}
          size={resolvedSize}
          strokeWidth={strokeWidth}
          weight={weight}
          className={cn(iconVariants({ intent, className }))}
          style={{
            width: resolvedSize,
            height: resolvedSize,
            ...style,
          }}
          {...props}
        />
      );
    }
  );

  WrappedIcon.displayName = `Icon(${Component.displayName || Component.name || "Reicon"})`;
  return WrappedIcon;
}
