import { spriteMarkup } from "./sprite-markup";

/** Inline SVG symbol library (acanthus ornaments). Render once per page. */
export default function Sprite() {
  return (
    <div
      aria-hidden
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      dangerouslySetInnerHTML={{ __html: spriteMarkup }}
    />
  );
}
