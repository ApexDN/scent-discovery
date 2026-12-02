import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type BottleArtProps = {
  color: string;
  liquid: string;
  accent: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function BottleArt({
  color,
  liquid,
  accent,
  label = "5 ml",
  size = "md",
  className,
}: BottleArtProps) {
  const style = {
    "--bottle-color": color,
    "--bottle-liquid": liquid,
    "--bottle-accent": accent,
  } as CSSProperties;

  return (
    <span
      className={cn("bottle-art", `bottle-art-${size}`, className)}
      style={style}
      aria-hidden="true"
    >
      <span className="bottle-cap" />
      <span className="bottle-neck" />
      <span className="bottle-body">
        <span className="bottle-fill" />
        <span className="bottle-label">
          <span className="bottle-label-brand">Scent Scout</span>
          <span className="bottle-label-volume">{label}</span>
        </span>
        <span className="bottle-gloss" />
      </span>
    </span>
  );
}

type BottleTrioProps = {
  colors: Array<{ color: string; liquid: string; accent: string }>;
  className?: string;
  size?: "sm" | "md" | "lg";
};

export function BottleTrio({
  colors,
  className,
  size = "md",
}: BottleTrioProps) {
  return (
    <span className={cn("bottle-trio", className)} aria-hidden="true">
      {colors.slice(0, 3).map((palette, index) => (
        <BottleArt
          key={`${palette.accent}-${index}`}
          {...palette}
          size={size}
          className={cn(
            index === 0 && "bottle-trio-left",
            index === 1 && "bottle-trio-center",
            index === 2 && "bottle-trio-right",
          )}
        />
      ))}
    </span>
  );
}
