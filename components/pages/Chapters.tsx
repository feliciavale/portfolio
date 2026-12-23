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
      <Orn name="fl-sprig" w={170} h={36} className="orn" />
    </Paper>
  );
}

export function ExperienceMain({ folio }: PageCtx) {
  const e = experience[0];
  return (
    <Paper folio={folio} left="II · Experience">
      <p className="eyebrow">Chapter II · in which she is apprenticed</p>
      <h3 className="entry">{e.role}</h3>
      <div className="meta">{e.org} <span className="date">{e.dates}</span></div>
      <ul className="marks">{e.points.map((p, i) => <Html key={i} as="li" html={p} />)}</ul>
      <div className="spacer" />
    </Paper>
  );
}

export function ExperienceSecond({ folio }: PageCtx) {
  const [a, b] = experience;
  return (
    <Paper folio={folio} left="II · Experience">
      <p className="eyebrow">The internship, in figures</p>
      <div className="figures">
        {a.figures!.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}
      </div>
      <Orn name="fl-sprig" w={200} h={42} className="orn" style={{ margin: "4px auto 8px" }} />
      <h3 className="entry">{b.role}</h3>
      <div className="meta">{b.org} <span className="date">{b.dates}</span></div>
      <ul className="marks">{b.points.map((p, i) => <Html key={i} as="li" html={p} />)}</ul>
      <div className="tech">{b.tech!.map((t) => <span key={t}>{t}</span>)}</div>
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
