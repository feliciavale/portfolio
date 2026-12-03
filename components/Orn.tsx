import type { CSSProperties } from "react";

export type OrnName =
  | "fl-corner" | "fl-wreath" | "fl-sprig" | "fl-rose" | "fl-bloom"
  | "fx-corner" | "fx-head" | "fx-foot";

type Props = {
  name: OrnName;
  w: number;
  h: number;
  className?: string;
  style?: CSSProperties;
};

/** One rose-vine ornament from the sprite, drawn at w × h. */
export default function Orn({ name, w, h, className, style }: Props) {
  return (
    <svg width={w} height={h} className={className} style={style} aria-hidden focusable="false">
      <use href={`#${name}`} width="100%" height="100%" />
    </svg>
  );
}

/** A rose wreath with a script monogram inside. */
export function WreathMono({ size = 150, text = "FV" }: { size?: number; text?: string }) {
  return (
    <div className="wreath-mono" style={{ width: size, height: size }}>
      <Orn name="fl-wreath" w={size} h={size} className="orn" />
      <span>{text}</span>
    </div>
  );
}
