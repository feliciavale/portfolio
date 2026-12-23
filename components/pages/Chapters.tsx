import type { ReactNode } from "react";
import Orn from "../Orn";
import Paper from "./Paper";
import { experience, preface, projects } from "@/lib/content";
import type { PageCtx } from "./types";

const Html = ({ html, as: Tag = "span" }: { html: string; as?: "span" | "li" | "p" }) => (
  <Tag dangerouslySetInnerHTML={{ __html: html }} />
);

export function Opener({ folio, numeral, title, tale, children }: PageCtx & { numeral: string; title: string; tale: string; children?: ReactNode }) {
  return (
    <Paper folio={folio} className="opener">
      <div className="chap">Chapter</div>
      <div className="wreathed">
        <Orn name="fl-wreath" w={230} h={230} className="orn wreath" />
        <div className="numeral">{numeral}</div>
      </div>
      <h2>{title}</h2>
      <div className="tale">{tale}</div>
      {children}
    </Paper>
  );
}

export function PrefaceOpener(ctx: PageCtx) {
  return (
    <Opener {...ctx} numeral="I" title="Preface" tale="in which our heroine is introduced">
      <p className="epigraph hand">what is done with love<br />is done well<cite>— Vincent van Gogh</cite></p>
    </Opener>
  );
}

export function Preface({ folio }: PageCtx) {
  return (
    <Paper folio={folio} left="I · Preface">
      <p className="eyebrow">About the author</p>
      <h2 className="title">{preface.heading}</h2>
      <p className="dropcap">{preface.lede}</p>
      <p>{preface.body}</p>
      <hr className="rule" />
      <dl className="particulars">
        {preface.particulars.map(([k, v]) => (
          <div key={k} className="row"><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <div className="spacer" />
    </Paper>
  );
}

export function ExperienceOpener(ctx: PageCtx) {
  return (
    <Opener {...ctx} numeral="II" title="Experience" tale="in which she is apprenticed">
      <p className="epigraph">
        Two apprenticeships: an enterprise document platform, and a mobile app.
      </p>
    </Opener>
  );
}

export function ExperienceIndex({ folio, pageOf }: PageCtx) {
  const first = experience[0];
  return (
    <Paper folio={folio} left="II · Experience">
      <p className="eyebrow">The two apprenticeships</p>
      <h2 className="title">The Roles</h2>
      <ol className="works-index roles">
        {experience.map((e, i) => (
          <li key={e.id}>
            <a data-goto={e.id}>
              <span className="wi-num">{["I", "II"][i]}</span>
              <span className="wi-body">
                <span className="wi-name">{e.role}</span>
                <span className="wi-sub">{e.org}</span>
                <span className="wi-sub">{e.summary}</span>
                <span className="wi-tech">{e.dates}</span>
              </span>
              <span className="pg">{pageOf(e.id)}</span>
            </a>
          </li>
        ))}
      </ol>
      <hr className="rule" />
      <p className="eyebrow">The first, in figures</p>
      <div className="figures">
        {first.figures!.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}
      </div>
      <div className="spacer" />
    </Paper>
  );
}

export function ExperienceRole({ folio, id }: PageCtx & { id: string }) {
  const e = experience.find((x) => x.id === id)!;
  return (
    <Paper folio={folio} left="II · Experience">
      <p className="eyebrow">{e.ordinal}</p>
      <h3 className="entry">{e.role}</h3>
      <div className="meta">{e.org}<span className="date">{e.dates}</span></div>
      <ul className="marks">{e.points.map((p, i) => <Html key={i} as="li" html={p} />)}</ul>
      {e.tech && <div className="tech after">{e.tech.map((t) => <span key={t}>{t}</span>)}</div>}
      <div className="spacer" />
    </Paper>
  );
}

export function WorksOpener(ctx: PageCtx) {
  return (
    <Opener {...ctx} numeral="III" title="Selected Works" tale="in which six enchantments are made">
      <p className="epigraph">
        Six works, each given a spread: the tale on the left, its plates on the right.
      </p>
    </Opener>
  );
}

export function WorksIndex({ folio, pageOf }: PageCtx) {
  return (
    <Paper folio={folio} left="III · Selected Works">
      <p className="eyebrow">The six enchantments</p>
      <h2 className="title">The Works</h2>
      <ol className="works-index">
        {projects.map((p, i) => (
          <li key={p.id}>
            <a data-goto={p.id}>
              <span className="wi-num">{["I", "II", "III", "IV", "V", "VI"][i]}</span>
              <span className="wi-body">
                <span className="wi-name">{p.name}</span>
                <span className="wi-sub">{p.summary}</span>
                <span className="wi-tech">{p.tech.slice(0, 4).join(" · ")}</span>
              </span>
              <span className="pg">{pageOf(p.id)}</span>
            </a>
          </li>
        ))}
      </ol>
      <div className="spacer" />
    </Paper>
  );
}

export function EducationOpener(ctx: PageCtx) {
  return (
    <Opener {...ctx} numeral="IV" title="Education &amp; Honours" tale="in which she studies">
      <p className="epigraph">Two schools, one hackathon final, and time given in service.</p>
    </Opener>
  );
}

export function SkillsOpener(ctx: PageCtx) {
  return (
    <Opener {...ctx} numeral="V" title="Skills &amp; Tongues" tale="in which her spells are written down">
      <p className="epigraph">The tools she works with, and the four languages she speaks.</p>
    </Opener>
  );
}

export function CorrespondenceOpener(ctx: PageCtx) {
  return (
    <Opener {...ctx} numeral="VI" title="Correspondence" tale="in which letters are exchanged">
      <p className="epigraph">Open to part-time, full-time or freelance work.</p>
    </Opener>
  );
}
