/*
  The first page after the cover — a framed prologue in engraved capitals:
  calligraphic corner scrolls, a headpiece of scrolls and rose sprigs,
  a large initial, and a faint rose-vine damask behind.
*/
import { author } from "@/lib/content";

export default function Prologue() {
  return (
    <div className="prologue">
      <svg className="pro-damask" aria-hidden>
        <rect width="100%" height="100%" fill="url(#fl-pattern)" />
      </svg>
      <div className="pro-rule outer" />
      <div className="pro-rule inner" />
      {(["tl", "tr", "bl", "br"] as const).map((c) => (
        <svg key={c} className={`pro-corner ${c}`} width="150" height="150" aria-hidden>
          <use href="#fx-corner" width="100%" height="100%" />
        </svg>
      ))}

      <div className="pro-body">
        <svg className="pro-head" width="250" height="84" aria-hidden><use href="#fx-head" width="100%" height="100%" /></svg>
        <div className="pro-initial">F</div>
        <p className="pro-lead">
          Once upon a time, in Jakarta, there lived a girl with a curious heart.
        </p>
        <div className="pro-line" />
        <p>
          She asked &ldquo;why?&rdquo; of every machine she met, and listened patiently until it answered.
          Where others saw a tangle, she saw a thread to follow.
        </p>
        <p>
          She loved things made with care &mdash; old books, roses, a well-kept garden &mdash; and believed
          that what lies hidden should be built as lovingly as what is seen.
        </p>
        <p>
          She gave her time to the elders and to the earth, learned the tongues of faraway lands, and
          never stopped wondering what waited on the next page.
        </p>
        <p>And so her story begins.</p>
      </div>

      <div className="pro-foot">
        <div className="pro-sign">{author.name}</div>
        <svg width="300" height="38" aria-hidden><use href="#fx-foot" width="100%" height="100%" /></svg>
      </div>
    </div>
  );
}
