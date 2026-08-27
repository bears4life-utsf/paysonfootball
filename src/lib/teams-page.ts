import { teams, type Team } from "@/data/schedules";
import { teamProfiles, type TeamProfile } from "@/data/team-profiles";

export const TEAMS_PAGE_TEAM_IDS = ["varsity", "jv"] as const;
export type TeamsPageTeamId = (typeof TEAMS_PAGE_TEAM_IDS)[number];

export const DEFAULT_TEAMS_PAGE_TEAM_ID: TeamsPageTeamId = "varsity";

export function parseTeamsPageTeamId(value: string | null): TeamsPageTeamId {
  if (!value) return DEFAULT_TEAMS_PAGE_TEAM_ID;
  return TEAMS_PAGE_TEAM_IDS.includes(value as TeamsPageTeamId)
    ? (value as TeamsPageTeamId)
    : DEFAULT_TEAMS_PAGE_TEAM_ID;
}

export function getTeamsPageScheduleTeams(): Team[] {
  return teams.filter((team) =>
    TEAMS_PAGE_TEAM_IDS.includes(team.id as TeamsPageTeamId),
  );
}

export function getTeamsPageProfiles(): TeamProfile[] {
  return teamProfiles.filter((team) =>
    TEAMS_PAGE_TEAM_IDS.includes(team.id as TeamsPageTeamId),
  );
}

export function getTeamProfile(teamId: TeamsPageTeamId): TeamProfile | undefined {
  return teamProfiles.find((team) => team.id === teamId);
}
