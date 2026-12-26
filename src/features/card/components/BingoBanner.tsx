import { useEffect } from "react";
import { useBingo } from "../BingoContext";
import { confettiBurst } from "../confetti";

interface BingoBannerProps {
  confettiOrigin: () => DOMRect | null;
}

const CONFETTI = ["#e8b64c", "#f3e6c4", "#7fb39a", "#c4553d", "#8fa6d8"];

export function BingoBanner({
  confettiOrigin,
}: BingoBannerProps): React.JSX.Element | null {
  const { state, lines, markedCount, markCelebrated, dismissBanner } =
    useBingo();
  const count = lines.done.length;

  useEffect(() => {
    if (count <= state.bingoShownFor) return;
    markCelebrated(count);
    const origin = confettiOrigin();
    if (origin) confettiBurst(origin, CONFETTI);
  }, [count, state.bingoShownFor, markCelebrated, confettiOrigin]);

  if (count === 0 || count <= state.bingoDismissedFor) return null;
  return (
    <div className="bingo-banner" role="status">
      <p className="bingo-title">Bingo!</p>
      <p>
        {count} {count === 1 ? "line" : "lines"} done at {markedCount} marked
        squares. Screenshot it, yell about it in chat, you know the drill.
      </p>
      <button type="button" className="btn" onClick={dismissBanner}>
        Keep playing for a full house
      </button>
    </div>
  );
}
