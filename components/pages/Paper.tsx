import type { ReactNode } from "react";

const ROMAN = ["", "i", "ii", "iii", "iv", "v"];

export function folioText(n: number) {
  return n <= 4 ? ROMAN[n] : String(n);
}

type Props = {
  folio?: number;
  left?: ReactNode;       // running head, left
  right?: ReactNode;      // running head, right
  className?: string;
  children: ReactNode;
};

/** A page of the book: running heads, content column and folio. */
export default function Paper({ folio, left, right, className = "", children }: Props) {
  return (
    <div className={`page ${className}`}>
      <svg className="pg-corner tl" aria-hidden><use href="#fl-corner" width="100%" height="100%" /></svg>
      <svg className="pg-corner br" aria-hidden><use href="#fl-corner" width="100%" height="100%" /></svg>
      {(left || right) && (
        <div className="running">
          <span>{left}</span>
          <span>{right ?? <a data-goto="contents">Contents</a>}</span>
        </div>
      )}
      {children}
      {folio !== undefined && folio > 1 && <div className="folio">{folioText(folio)}</div>}
    </div>
  );
}
