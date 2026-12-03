export type PageCtx = {
  /** this page's number in the book */
  folio: number;
  /** page number of a named anchor, e.g. pageOf("sentinel") */
  pageOf: (anchor: string) => number;
};
