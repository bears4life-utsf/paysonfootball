"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";

import type { Team } from "@/data/schedules";

type TeamSelectProps = {
  teams: Team[];
  selectedTeamId: string;
  onSelect: (teamId: string) => void;
};

export function TeamSelect({ teams, selectedTeamId, onSelect }: TeamSelectProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + delta + teams.length) % teams.length;
    const nextTeam = teams[nextIndex];
    if (!nextTeam) return;
    onSelect(nextTeam.id);
    refs.current[nextIndex]?.focus();
  };

  return (
    <div className="relative z-10 w-full">
      <p
        id="team-select-label"
        className="mb-2 font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.16em] text-[#4f5854]"
      >
        Team
      </p>
      <div
        role="radiogroup"
        aria-labelledby="team-select-label"
        className="flex w-full border-b border-[#D5D9DA]"
      >
        {teams.map((team, index) => {
          const active = team.id === selectedTeamId;
          return (
            <button
              key={team.id}
              ref={(node) => {
                refs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onKeyDown={(event) => onKeyDown(event, index)}
              onClick={() => {
                if (team.id !== selectedTeamId) onSelect(team.id);
              }}
              className={`focus-ring min-h-11 flex-1 touch-manipulation px-3 py-3 font-[family-name:var(--font-display)] text-sm uppercase tracking-wide transition sm:flex-none sm:px-5 ${
                active
                  ? "border-b-2 border-[#075C35] text-[#075C35]"
                  : "border-b-2 border-transparent text-[#4f5854] hover:text-[#090A0A]"
              }`}
            >
              {team.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
