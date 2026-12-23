import Orn from "../Orn";
import Paper from "./Paper";
import { leafySpecies, projects, tweetieFeatures, type Project } from "@/lib/content";
import type { PageCtx } from "./types";
import { asset } from "@/lib/asset";

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII"];

const byId = (id: string) => projects.find((p) => p.id === id)!;

export function ProjectText({ folio, id }: PageCtx & { id: string }) {
  const p: Project = byId(id);
  return (
    <Paper folio={folio} left="III · Selected Works">
      <p className="eyebrow">{p.ordinal}</p>
      <h3 className="work-title">{p.name}</h3>
      <div className="work-sub">{p.subtitle}</div>
      <div className="tech">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <p className="dropcap">{p.intro}</p>
      {p.figures && (
        <div className="figures">
          {p.figures.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}
        </div>
      )}
      <ul className="marks">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
      {(p.live || p.source) && (
        <div className="refs">
          {p.live && <a className="ref" href={p.live} target="_blank" rel="noopener">Visit the live edition ↗</a>}
          {p.source && <a className="ref" href={p.source} target="_blank" rel="noopener">Source on GitHub ↗</a>}
        </div>
      )}
      <div className="spacer" />
    </Paper>
  );
}

export function ProjectPlates({ folio, id, firstPlate }: PageCtx & { id: string; firstPlate: number }) {
  const p = byId(id);
  const plates = p.plates ?? [];
  const last = firstPlate + plates.length - 1;
  return (
    <Paper folio={folio} left={`Plates ${ROMAN[firstPlate]} – ${ROMAN[last]}`} right={p.name}>
      <div className="plates">
        {plates.map((pl, i) => (
          <figure className="plate" key={pl.src} data-src={pl.src}>
            <div className="frame">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(pl.src)} alt={pl.alt} loading="lazy" style={pl.position ? { objectPosition: pl.position } : undefined} /></div>
            <figcaption><b>Plate {ROMAN[firstPlate + i]}.</b> {pl.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="plate-note">Click a plate to see it at full size.</p>
    </Paper>
  );
}

function EngravedFrame({ children, height }: { children: React.ReactNode; height: number }) {
  return (
    <div className="engraving" style={{ height }}>
      <Orn name="fl-corner" w={84} h={84} className="crn tl" />
      <Orn name="fl-corner" w={84} h={84} className="crn tr" />
      <Orn name="fl-corner" w={84} h={84} className="crn bl" />
      <Orn name="fl-corner" w={84} h={84} className="crn br" />
      {children}
    </div>
  );
}

export function TweetiePlate({ folio, plate }: PageCtx & { plate: number }) {
  const p = byId("tweetie");
  return (
    <Paper folio={folio} left={`Plate ${ROMAN[plate]}`} right={p.name}>
      <EngravedFrame height={300}>
        <div className="oval">
          <span className="mono">T</span>
          <small>A Social Network</small>
        </div>
      </EngravedFrame>
      <p className="plate-cap"><b>Plate {ROMAN[plate]}.</b> The anatomy of a small social network.</p>
      <h4 className="index-head">Index of Features</h4>
      <ol className="feature-index">
        {tweetieFeatures.map((f, i) => <li key={f}><span>{String(i + 1).padStart(2, "0")}</span>{f}</li>)}
      </ol>
      <div className="spacer" />
      <div className="refs center-refs">
        <a className="ref" href={p.live} target="_blank" rel="noopener">See it live ↗</a>
      </div>
    </Paper>
  );
}

export function LeafyPlate({ folio, plate }: PageCtx & { plate: number }) {
  return (
    <Paper folio={folio} left={`Plate ${ROMAN[plate]}`} right="Leafy">
      <EngravedFrame height={300}>
        <div className="specimen">
          <div className="sp-col">
            <span className="callout"><i>Fig. 1</i> Photograph</span>
            <span className="callout"><i>Fig. 3</i> Species named</span>
          </div>
          <svg width="128" height="192" aria-hidden><use href="#fl-bloom" width="100%" height="100%" /></svg>
          <div className="sp-col right">
            <span className="callout"><i>Fig. 2</i> Model, 224 × 224</span>
            <span className="callout"><i>Fig. 4</i> Facts from Wikipedia</span>
          </div>
        </div>
      </EngravedFrame>
      <p className="plate-cap"><b>Plate {ROMAN[plate]}.</b> From photograph to specimen, in four steps.</p>
      <h4 className="index-head">The Seven Species</h4>
      <ol className="species">
        {leafySpecies.map((s) => <li key={s}>{s}</li>)}
      </ol>
      <div className="spacer" />
    </Paper>
  );
}
