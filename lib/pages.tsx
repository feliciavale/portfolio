import type { ReactNode } from "react";
import type { PageCtx } from "@/components/pages/types";
import Cover from "@/components/pages/Cover";
import { Contents, CvPage, Endpaper, TitlePage } from "@/components/pages/FrontMatter";
import Prologue from "@/components/pages/Prologue";
import { ExperienceMain, ExperienceSecond, Preface, PrefaceOpener, WorksIndex, WorksOpener } from "@/components/pages/Chapters";
import { LeafyPlate, ProjectPlates, ProjectText, TweetiePlate } from "@/components/pages/Works";
import { BackCover, Colophon, Correspondence, Education, Finis, Skills } from "@/components/pages/BackMatter";

export type PageType = "cover" | "prologue" | "endpaper" | "paper" | "backcover";

export type PageDef = {
  type: PageType;
  label: string;          // shown in the navigation bar
  anchor?: string;        // link target: #anchor, data-goto="anchor"
  render: (ctx: PageCtx) => ReactNode;
};

/*
  Reading order. Page 0 is the front cover; the last page is the back cover.
  On wide screens pages are bound two to a leaf, so odd pages sit on the LEFT
  of a spread and even pages on the RIGHT. Keep the total even.
*/
export const PAGES: PageDef[] = [
  { type: "cover", label: "The cover", anchor: "cover", render: () => <Cover /> },
  { type: "prologue", label: "Once upon a time", anchor: "prologue", render: () => <Prologue /> },
  { type: "paper", label: "Title page", render: () => <TitlePage /> },
  { type: "paper", label: "The Curriculum Vitae", anchor: "cv", render: (c) => <CvPage {...c} /> },
  { type: "paper", label: "Contents", anchor: "contents", render: (c) => <Contents {...c} /> },

  { type: "paper", label: "I · Preface", anchor: "preface", render: (c) => <PrefaceOpener {...c} /> },
  { type: "paper", label: "I · Preface", render: (c) => <Preface {...c} /> },

  { type: "paper", label: "II · Experience", anchor: "experience", render: (c) => <ExperienceMain {...c} /> },
  { type: "paper", label: "II · Experience", render: (c) => <ExperienceSecond {...c} /> },

  { type: "paper", label: "III · Selected Works", anchor: "works", render: (c) => <WorksOpener {...c} /> },
  { type: "paper", label: "III · Selected Works", render: (c) => <WorksIndex {...c} /> },

  // each work is one spread: the account on the left, the plates on the right
  { type: "paper", label: "Chatter Box", anchor: "chatterbox", render: (c) => <ProjectText {...c} id="chatterbox" /> },
  { type: "paper", label: "Chatter Box · plates", render: (c) => <ProjectPlates {...c} id="chatterbox" firstPlate={1} /> },
  { type: "paper", label: "Cafélingo", anchor: "cafelingo", render: (c) => <ProjectText {...c} id="cafelingo" /> },
  { type: "paper", label: "Cafélingo · plates", render: (c) => <ProjectPlates {...c} id="cafelingo" firstPlate={5} /> },
  { type: "paper", label: "Sentinel", anchor: "sentinel", render: (c) => <ProjectText {...c} id="sentinel" /> },
  { type: "paper", label: "Sentinel · plates", render: (c) => <ProjectPlates {...c} id="sentinel" firstPlate={9} /> },
  { type: "paper", label: "BrokeBuddies", anchor: "brokebuddies", render: (c) => <ProjectText {...c} id="brokebuddies" /> },
  { type: "paper", label: "BrokeBuddies · plates", render: (c) => <ProjectPlates {...c} id="brokebuddies" firstPlate={13} /> },
  { type: "paper", label: "Tweetie", anchor: "tweetie", render: (c) => <ProjectText {...c} id="tweetie" /> },
  { type: "paper", label: "Tweetie · plate", render: (c) => <TweetiePlate {...c} plate={17} /> },
  { type: "paper", label: "Leafy", anchor: "leafy", render: (c) => <ProjectText {...c} id="leafy" /> },
  { type: "paper", label: "Leafy · plate", render: (c) => <LeafyPlate {...c} plate={18} /> },

  // education and skills face each other on one spread
  { type: "paper", label: "IV · Education & Honours", anchor: "education", render: (c) => <Education {...c} /> },
  { type: "paper", label: "V · Skills & Tongues", anchor: "skills", render: (c) => <Skills {...c} /> },

  { type: "paper", label: "VI · Correspondence", anchor: "correspondence", render: (c) => <Correspondence {...c} /> },
  { type: "paper", label: "Colophon", anchor: "colophon", render: (c) => <Colophon {...c} /> },
  { type: "paper", label: "The End", render: (c) => <Finis {...c} /> },
  { type: "endpaper", label: "Endpaper", render: () => <Endpaper /> },
  { type: "backcover", label: "The back cover", render: () => <BackCover /> },
];

export const ANCHORS: Record<string, number> = Object.fromEntries(
  PAGES.flatMap((p, i) => (p.anchor ? [[p.anchor, i]] : [])),
);

export const pageOf = (anchor: string) => ANCHORS[anchor] ?? 0;
