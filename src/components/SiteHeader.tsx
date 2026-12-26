import type { ReactNode } from "react";
import "./site-header.css";

interface SiteHeaderProps {
  children?: ReactNode;
}

export function SiteHeader({ children }: SiteHeaderProps): React.JSX.Element {
  return (
    <header className="masthead">
      <div className="masthead-title">
        <h1>
          Owl Post <span>Bingo</span>
        </h1>
        <p className="tagline">
          A card for every night of season 1, The Philosopher's Stone.
          Predictions, memes, and the group chat's very strong feelings.
        </p>
      </div>
      {children}
    </header>
  );
}
