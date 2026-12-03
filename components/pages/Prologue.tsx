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
          Once upon a time, in Jakarta, a girl learned to speak to machines.
        </p>
        <div className="pro-line" />
        <p>
          She studied software engineering at BINUS University, crossed the sea — remotely — to build
          for a company in New Zealand, and now builds workflow systems for enterprise clients.
        </p>
        <p>
          She wrote spells in SQL and JavaScript, taught a model to catch fraud, and made a small app so
          that friends could split the bill without a quarrel.
        </p>
        <p>This book is the tale of those works.</p>
      </div>

      <div className="pro-foot">
        <div className="pro-sign">{author.name}</div>
        <svg width="300" height="38" aria-hidden><use href="#fx-foot" width="100%" height="100%" /></svg>
      </div>
    </div>
  );
}
