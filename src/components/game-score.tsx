import type { Game } from "@/data/schedules";

type GameScoreProps = {
  game: Game;
  className?: string;
};

export function GameScore({ game, className = "" }: GameScoreProps) {
  if (game.status !== "final" || !game.score) return null;

  const won = game.score.startsWith("W ");
  const lost = game.score.startsWith("L ");
  const display = game.score.replace(/^[WL]\s+/, "");

  return (
    <p
      className={`font-[family-name:var(--font-display)] text-lg uppercase tracking-tight tabular-nums sm:text-xl ${
        won ? "text-[#075C35]" : lost ? "text-[#090A0A]" : "text-[#090A0A]"
      } ${className}`}
    >
      {won ? (
        <span className="mr-2 text-sm text-[#075C35]">W</span>
      ) : lost ? (
        <span className="mr-2 text-sm text-[#6b716e]">L</span>
      ) : null}
      {display}
    </p>
  );
}
