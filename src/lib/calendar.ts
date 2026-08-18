import type { Game, Team } from "@/data/schedules";

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isLiveOrPast: boolean;
};

function parseKickoff(game: Game): Date | null {
  if (!game.date) return null;
  if (!game.time || game.time.toUpperCase() === "TBA") {
    return new Date(`${game.date}T19:00:00`);
  }

  const match = game.time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return new Date(`${game.date}T19:00:00`);

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();

  if (period === "PM" && hours < 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  const hh = String(hours).padStart(2, "0");
  const mm = String(minutes).padStart(2, "0");
  return new Date(`${game.date}T${hh}:${mm}:00`);
}

export function getKickoffDate(game: Game): Date | null {
  return parseKickoff(game);
}

export function getCountdownParts(game: Game, now = new Date()): CountdownParts {
  const kickoff = parseKickoff(game);
  if (!kickoff) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0, isLiveOrPast: true };
  }

  const totalMs = kickoff.getTime() - now.getTime();
  if (totalMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0, isLiveOrPast: true };
  }

  const days = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((totalMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((totalMs / (1000 * 60)) % 60);
  const seconds = Math.floor((totalMs / 1000) % 60);

  return { days, hours, minutes, seconds, totalMs, isLiveOrPast: false };
}

function stampIcsDate(d: Date): string {
  return d
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function eventTitle(game: Game): string {
  return `Payson Lions Football ${game.homeAway === "home" ? "vs" : "at"} ${game.opponent}`;
}

function eventLocation(game: Game): string {
  return [game.venueName, game.address, game.city, game.state, game.zip]
    .filter(Boolean)
    .join(", ");
}

function eventTimes(game: Game): { kickoff: Date; end: Date } {
  const kickoff = parseKickoff(game) ?? new Date(`${game.date}T19:00:00`);
  const end = new Date(kickoff.getTime() + 3 * 60 * 60 * 1000);
  return { kickoff, end };
}

function isExportableGame(game: Game): boolean {
  return game.status !== "canceled";
}

function exportableGames(games: Game[]): Game[] {
  return games.filter(isExportableGame);
}

function buildVEventLines(game: Game, now = new Date()): string[] {
  const { kickoff, end } = eventTimes(game);

  return [
    "BEGIN:VEVENT",
    `UID:${game.id}@paysonfootball.com`,
    `DTSTAMP:${stampIcsDate(now)}`,
    `DTSTART:${stampIcsDate(kickoff)}`,
    `DTEND:${stampIcsDate(end)}`,
    `SUMMARY:${eventTitle(game)}`,
    `LOCATION:${eventLocation(game)}`,
    "DESCRIPTION:Payson Lions Football game",
    "END:VEVENT",
  ];
}

function wrapCalendar(eventLines: string[], calendarName?: string): string {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Payson Lions Football//EN"];
  if (calendarName) {
    lines.push(`X-WR-CALNAME:${calendarName}`);
  }
  lines.push(...eventLines, "END:VCALENDAR");
  return lines.join("\r\n");
}

function seasonLabelFor(teams: Team[]): string {
  return teams.find((team) => team.seasonLabel)?.seasonLabel ?? "schedule";
}

export function buildGoogleCalendarUrl(game: Game): string {
  const { kickoff, end } = eventTimes(game);
  const title = encodeURIComponent(eventTitle(game));
  const details = encodeURIComponent("Payson Lions Football game");
  const location = encodeURIComponent(eventLocation(game));

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${stampIcsDate(kickoff)}/${stampIcsDate(end)}&details=${details}&location=${location}`;
}

export function buildOutlookCalendarUrl(game: Game): string {
  const { kickoff, end } = eventTimes(game);
  const title = encodeURIComponent(eventTitle(game));
  const location = encodeURIComponent(eventLocation(game));

  return `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${title}&startdt=${kickoff.toISOString()}&enddt=${end.toISOString()}&location=${location}&body=${encodeURIComponent("Payson Lions Football game")}`;
}

export function buildAppleCalendarIcs(game: Game): string {
  return wrapCalendar(buildVEventLines(game));
}

export function buildTeamIcs(team: Team): string {
  const events = exportableGames(team.games).flatMap((game) => buildVEventLines(game));
  return wrapCalendar(events, `Payson Lions ${team.name} ${team.seasonLabel}`);
}

export function buildAllTeamsIcs(allTeams: Team[]): string {
  const events = allTeams
    .flatMap((team) => exportableGames(team.games))
    .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))
    .flatMap((game) => buildVEventLines(game));
  return wrapCalendar(events, `Payson Lions Football ${seasonLabelFor(allTeams)}`);
}

export function teamIcsFilename(team: Team): string {
  return `payson-lions-${team.id}-${team.seasonLabel}.ics`;
}

export function allTeamsIcsFilename(allTeams: Team[]): string {
  return `payson-lions-${seasonLabelFor(allTeams)}.ics`;
}

export function downloadIcs(ics: string, filename: string): void {
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
