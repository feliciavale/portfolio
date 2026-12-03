import Orn, { WreathMono } from "../Orn";
import Paper from "./Paper";
import { author, education, honours, service, skills, tongues } from "@/lib/content";
import { BackCard } from "./Cover";
import type { PageCtx } from "./types";

const Html = ({ html }: { html: string }) => <li dangerouslySetInnerHTML={{ __html: html }} />;

export function Education({ folio }: PageCtx) {
  return (
    <Paper folio={folio} left="IV · Education & Honours">
      <p className="eyebrow">Chapter IV · in which she studies</p>
      <h2 className="title">Education &amp; Honours</h2>
      {education.map((e) => (
        <div className="entry-sm" key={e.school}>
          <h4>{e.school}</h4>
          <div className="entry-date">{e.dates}</div>
          <div className="meta">{e.detail}</div>
          <div className="small muted">{e.place}</div>
        </div>
      ))}
      <hr className="rule" />
      <p className="eyebrow">Achievements</p>
      <ul className="marks">{honours.map((h) => <Html key={h} html={h} />)}</ul>
      <p className="eyebrow" style={{ marginTop: 12 }}>In service</p>
      <ul className="marks">{service.map((h) => <Html key={h} html={h} />)}</ul>
      <div className="spacer" />
      <Orn name="fl-sprig" w={170} h={36} className="orn" />
    </Paper>
  );
}

export function Skills({ folio }: PageCtx) {
  return (
    <Paper folio={folio} left="V · Skills & Tongues">
      <p className="eyebrow">Chapter V · her spells & tongues</p>
      <h2 className="title">Skills &amp; Tongues</h2>
      <div className="glossary">
        {skills.map((g, i) => (
          <div key={g.title}>
            <h4>{g.title}</h4>
            <div className={`tags t${i}`}>{g.items.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        ))}
        <h4>Tongues spoken</h4>
        <dl className="particulars tongues">
          {tongues.map(([k, v]) => <div key={k} className="row"><dt>{k}</dt><dd><em>{v}</em></dd></div>)}
        </dl>
      </div>
      <div className="spacer" />
    </Paper>
  );
}

export function Correspondence({ folio }: PageCtx) {
  return (
    <Paper folio={folio} left="VI · Correspondence">
      <p className="eyebrow">Chapter VI · send word by post</p>
      <h2 className="title">Correspondence</h2>
      <p>
        I am open to <em>part-time, full-time or freelance</em> work — backend services, API
        integrations, workflow and document automation, or a full-stack build from the database up —
        and always glad of a new challenge. Letters are answered promptly.
      </p>
      <hr className="rule" />
      <dl className="particulars">
        <div className="row"><dt>Post</dt><dd><a href={`mailto:${author.email}`}>{author.email}</a></dd></div>
        <div className="row"><dt>Telephone</dt><dd><a href={`tel:${author.phoneHref}`}>{author.phone}</a></dd></div>
        <div className="row"><dt>GitHub</dt><dd><a href={author.githubUrl} target="_blank" rel="noopener">{author.github}</a></dd></div>
        <div className="row"><dt>LinkedIn</dt><dd><a href={author.linkedinUrl} target="_blank" rel="noopener">{author.linkedin}</a></dd></div>
        <div className="row"><dt>Residence</dt><dd>{author.city}</dd></div>
        <div className="row"><dt>CV</dt><dd><a data-cv className="cv-link">Preview the CV</a></dd></div>
      </dl>
      <div className="spacer" />
      <div className="center">
        <a className="seal" href={`mailto:${author.email}?subject=Hello%20Felicia`}>
          <span>FV</span>
          <small>Write</small>
        </a>
      </div>
      <div className="spacer" style={{ flex: 0.4 }} />
    </Paper>
  );
}

export function Colophon({ folio }: PageCtx) {
  return (
    <Paper folio={folio} className="colophon">
      <WreathMono size={150} />
      <p className="eyebrow center" style={{ marginTop: 10 }}>Colophon</p>
      <p className="center lead-italic">
        This little book was penned in a flowing copperplate hand, and set in old-fashioned
        letters of the kind printers once cut by candlelight.
      </p>
      <p className="center lead-italic">
        Its roses were grown vine by vine, its pages bound with care. It is kept nowhere but here,
        and turned only by you.
      </p>
    </Paper>
  );
}

export function Finis({ folio }: PageCtx) {
  return (
    <Paper folio={folio} className="finis-page">
      <div className="spacer" />
      <Orn name="fl-sprig" w={300} h={64} className="orn" />
      <div className="finis">The End</div>
      <p className="center lead-italic">…for now. The story is still being written.</p>
      <div className="refs center-refs">
        <a className="ref" data-goto="cover">Begin again</a>
        <a className="ref" data-goto="contents">Return to the Contents</a>
        <a className="ref" data-cv>Preview the CV</a>
      </div>
      <div className="spacer" />
    </Paper>
  );
}

export function BackCover() {
  return <BackCard />;
}
