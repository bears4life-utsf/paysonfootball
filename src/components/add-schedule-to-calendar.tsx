"use client";

import { CalendarPlus } from "lucide-react";

import type { Team } from "@/data/schedules";
import {
  allTeamsIcsFilename,
  buildAllTeamsIcs,
  buildTeamIcs,
  downloadIcs,
  teamIcsFilename,
} from "@/lib/calendar";

type AddScheduleToCalendarProps = {
  selectedTeam: Team;
  teams: Team[];
};

function hasExportableGames(team: Team): boolean {
  return team.games.some((game) => game.status !== "canceled");
}

export function AddScheduleToCalendar({ selectedTeam, teams }: AddScheduleToCalendarProps) {
  const selectedEnabled = hasExportableGames(selectedTeam);
  const bothEnabled = teams.some(hasExportableGames);

  return (
    <div className="mt-5">
      <p
        id="add-schedule-calendar-label"
        className="mb-2 font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.16em] text-[#4f5854]"
      >
        Add to calendar
      </p>
      <div
        role="group"
        aria-labelledby="add-schedule-calendar-label"
        className="flex flex-col gap-2 sm:flex-row sm:flex-wrap"
      >
        <button
          type="button"
          disabled={!selectedEnabled}
          onClick={() => downloadIcs(buildTeamIcs(selectedTeam), teamIcsFilename(selectedTeam))}
          className="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded bg-[#075C35] px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#043D25] disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
        >
          <CalendarPlus size={16} aria-hidden />
          Add {selectedTeam.name} games
        </button>
        <button
          type="button"
          disabled={!bothEnabled}
          onClick={() => downloadIcs(buildAllTeamsIcs(teams), allTeamsIcsFilename(teams))}
          className="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded border border-black/80 bg-white px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-[#F3F4F4] disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
        >
          Add both teams
        </button>
      </div>
    </div>
  );
}
