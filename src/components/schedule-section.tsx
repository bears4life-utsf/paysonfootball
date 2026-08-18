"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { startTransition, useCallback, useEffect, useMemo, useState } from "react";

import { AddScheduleToCalendar } from "@/components/add-schedule-to-calendar";
import { AwayVenueList } from "@/components/away-venue-list";
import { EmptyScheduleState } from "@/components/empty-schedule-state";
import { NextGamePanel } from "@/components/next-game-panel";
import { ScheduleCardList } from "@/components/schedule-card-list";
import { ScheduleTable } from "@/components/schedule-table";
import { TeamSelect } from "@/components/team-select";
import { teams, type Team } from "@/data/schedules";
import { getAwayVenues, getNextUpcomingGame, getSeasonState } from "@/lib/schedule-utils";

const DEFAULT_TEAM_ID = "varsity";

function getSelectedTeam(selectedTeamId: string): Team {
  return teams.find((team) => team.id === selectedTeamId) ?? teams[0];
}

function parseTeamId(value: string | null): string {
  if (!value) return DEFAULT_TEAM_ID;
  return teams.some((team) => team.id === value) ? value : DEFAULT_TEAM_ID;
}

export function ScheduleSection() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const teamFromUrl = parseTeamId(searchParams.get("team"));
  const [selectedTeamId, setSelectedTeamId] = useState(teamFromUrl);

  useEffect(() => {
    setSelectedTeamId(teamFromUrl);
  }, [teamFromUrl]);

  const selectedTeam = getSelectedTeam(selectedTeamId);
  const nextGame = useMemo(
    () => getNextUpcomingGame(selectedTeam.games),
    [selectedTeam.games],
  );
  // Exclude the featured Next Game from the list so it isn't shown twice.
  const remainingGames = useMemo(
    () =>
      nextGame
        ? selectedTeam.games.filter((game) => game.id !== nextGame.id)
        : selectedTeam.games,
    [nextGame, selectedTeam.games],
  );
  const awayVenues = useMemo(() => getAwayVenues(selectedTeam), [selectedTeam]);
  const seasonState = useMemo(
    () => getSeasonState(selectedTeam.games),
    [selectedTeam.games],
  );

  const selectTeam = useCallback(
    (teamId: string) => {
      const nextTeam = parseTeamId(teamId);
      setSelectedTeamId(nextTeam);

      const params = new URLSearchParams(searchParams.toString());
      params.set("view", "team");
      params.set("team", nextTeam);
      params.delete("week");

      startTransition(() => {
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    if (searchParams.get("view") !== "week") return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("view", "team");
    params.set("team", parseTeamId(params.get("team")));
    params.delete("week");

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }, [pathname, router, searchParams]);

  return (
    <section id="schedule" className="relative w-full">
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        <h2 className="font-[family-name:var(--font-display)] text-4xl uppercase tracking-tight text-[#090A0A] sm:text-5xl">
          Schedule
        </h2>

        <div className="mt-5">
          <TeamSelect
            teams={teams}
            selectedTeamId={selectedTeamId}
            onSelect={selectTeam}
          />
        </div>

        <AddScheduleToCalendar selectedTeam={selectedTeam} teams={teams} />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-3xl uppercase tracking-tight text-[#090A0A] sm:text-4xl">
            {selectedTeam.seasonLabel} {selectedTeam.name} Schedule
          </h3>
          <p className="mt-2 text-sm text-[#4f5854]">
            <span className="font-semibold text-[#090A0A]">REGION</span> marks region games.
          </p>
        </div>

        <div className="mt-6 space-y-5">
          {selectedTeam.games.length === 0 ? (
            <EmptyScheduleState teamName={selectedTeam.name} />
          ) : (
            <>
              {seasonState === "complete" ? (
                <section className="rounded border border-[#C8CDD0] bg-white p-5 sm:p-6">
                  <h4 className="font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight text-[#090A0A]">
                    Season Complete
                  </h4>
                  <p className="mt-2 text-[#4f5854]">
                    The season has ended. The full schedule remains available below.
                  </p>
                </section>
              ) : nextGame ? (
                <NextGamePanel game={nextGame} />
              ) : null}

              {remainingGames.length > 0 ? (
                <>
                  <ScheduleTable games={remainingGames} />
                  <ScheduleCardList games={remainingGames} />
                </>
              ) : null}
              <AwayVenueList venues={awayVenues} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
