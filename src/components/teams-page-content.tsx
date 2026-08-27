"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { startTransition, useCallback } from "react";

import { TeamSelect } from "@/components/team-select";
import { TeamsDirectory } from "@/components/teams-directory";
import {
  DEFAULT_TEAMS_PAGE_TEAM_ID,
  getTeamProfile,
  getTeamsPageScheduleTeams,
  parseTeamsPageTeamId,
} from "@/lib/teams-page";

export function TeamsPageContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedTeamId = parseTeamsPageTeamId(searchParams.get("team"));
  const scheduleTeams = getTeamsPageScheduleTeams();
  const selectedTeam = getTeamProfile(selectedTeamId);

  const selectTeam = useCallback(
    (teamId: string) => {
      const nextTeam = parseTeamsPageTeamId(teamId);

      const params = new URLSearchParams(searchParams.toString());
      if (nextTeam === DEFAULT_TEAMS_PAGE_TEAM_ID) {
        params.delete("team");
      } else {
        params.set("team", nextTeam);
      }

      const query = params.toString();
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      });
    },
    [pathname, router, searchParams],
  );

  if (!selectedTeam) return null;

  return (
    <>
      <div className="mb-8 max-w-xl">
        <TeamSelect
          teams={scheduleTeams}
          selectedTeamId={selectedTeamId}
          onSelect={selectTeam}
        />
      </div>
      <TeamsDirectory team={selectedTeam} />
    </>
  );
}
