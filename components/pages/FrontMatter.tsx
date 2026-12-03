import Orn, { WreathMono } from "../Orn";
import Paper from "./Paper";
import { author, cv, projects } from "@/lib/content";
import { asset } from "@/lib/asset";
import type { PageCtx } from "./types";

/** Burgundy endpaper printed with cream rose-vines. */
export function Endpaper() {
  return (
    <div className="endpaper">
      <svg className="pattern" aria-hidden>
        <rect width="100%" height="100%" fill="url(#fl-pattern)" />
      </svg>
    </div>
  );
}

export function TitlePage() {
  return (
    <Paper className="titlepage">
      <Orn name="fl-sprig" w={300} h={64} className="orn" />
      <div className="pre">The Tales of</div>
      <h1>{author.name}</h1>
      <div className="role">{author.role}</div>
      <div className="small muted"><em>{author.study}</em></div>
      <WreathMono size={150} />
      <p className="center lead-italic">
        A storybook portfolio, in which are told the apprenticeships, the enchanted works and the
        spells of its heroine — with illustrative plates.
      </p>
      <div className="spacer" />
      <div className="press">Jakarta · MMXXVI</div>
    </Paper>
  );
}

export function CvPage({ folio }: PageCtx) {
  return (
    <Paper folio={folio} left="The Tales" right="The Curriculum Vitae">
      <p className="eyebrow center">Before we begin</p>
      <h2 className="title center" style={{ marginBottom: 6 }}>The Curriculum Vitae</h2>
      <p className="center lead-italic small" style={{ marginBottom: 12 }}>
        The whole tale on a single page. Click it to read at full size.
      </p>
      <button className="cv-thumb" data-cv aria-label="Open the CV preview">
        <span className="cv-paper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(cv.src)} alt="Preview of Felicia Valerin's CV" loading="lazy" decoding="async" />
        </span>
        <Orn name="fl-corner" w={84} h={84} className="cv-crn tl" />
        <Orn name="fl-corner" w={84} h={84} className="cv-crn br" />
      </button>
      <div className="refs center-refs" style={{ marginTop: 14 }}>
        <a className="ref" data-cv>Read the CV ↗</a>
        <a className="ref" href={author.githubUrl} target="_blank" rel="noopener">GitHub ↗</a>
        <a className="ref" href={author.linkedinUrl} target="_blank" rel="noopener">LinkedIn ↗</a>
      </div>
      <div className="spacer" />
    </Paper>
  );
}

export function Contents({ folio, pageOf }: PageCtx) {
  const main: [string, string, string][] = [
    ["I", "Preface", "preface"],
    ["II", "Experience", "experience"],
    ["III", "Selected Works", "works"],
  ];
  const back: [string, string, string][] = [
    ["IV", "Education & Honours", "education"],
    ["V", "Skills & Tongues", "skills"],
    ["VI", "Correspondence", "correspondence"],
  ];
  const Row = ([num, name, id]: [string, string, string]) => (
    <li key={id}>
      <a data-goto={id}>
        <span className="num">{num}</span>
        <span className="name">{name}</span>
        <span className="pg">{pageOf(id)}</span>
      </a>
    </li>
  );
  return (
    <Paper folio={folio} left="The Tales" right="Contents">
      <Orn name="fl-sprig" w={230} h={50} className="orn" />
      <h2 className="title center" style={{ marginBottom: 6 }}>Contents</h2>
      <ol className="toc">
        <li className="sub">
          <a data-goto="cv"><span className="num" /><span className="name">The Curriculum Vitae</span><span className="pg">{pageOf("cv")}</span></a>
        </li>
        {main.map(Row)}
        {projects.map((p) => (
          <li className="sub" key={p.id}>
            <a data-goto={p.id}>
              <span className="num" />
              <span className="name">{p.name}</span>
              <span className="pg">{pageOf(p.id)}</span>
            </a>
          </li>
        ))}
        {back.map(Row)}
      </ol>
      <div className="spacer" />
    </Paper>
  );
}
