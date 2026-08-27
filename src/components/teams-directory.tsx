"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import type { RosterPlayer, TeamProfile } from "@/data/team-profiles";

type SortKey = "number" | "firstName" | "lastName" | "grade";
type SortDir = "asc" | "desc";

const GRADE_RANK: Record<string, number> = {
  "Fr.": 1,
  Freshman: 1,
  "So.": 2,
  Sophomore: 2,
  "Jr.": 3,
  Junior: 3,
  "Sr.": 4,
  Senior: 4,
};

function rosterNumberValue(number: string) {
  const first = number.split("/")[0]?.trim();
  const parsed = Number.parseInt(first ?? number, 10);
  return Number.isFinite(parsed) ? parsed : Number.MAX_SAFE_INTEGER;
}

function nameParts(name: string) {
  const parts = name.trim().split(/\s+/);
  return {
    first: (parts[0] ?? name).toLocaleLowerCase(),
    last: (parts[parts.length - 1] ?? name).toLocaleLowerCase(),
  };
}

function comparePlayers(a: RosterPlayer, b: RosterPlayer, key: SortKey, dir: SortDir) {
  const sign = dir === "asc" ? 1 : -1;
  if (key === "number") {
    return (rosterNumberValue(a.number) - rosterNumberValue(b.number)) * sign;
  }
  if (key === "grade") {
    const gradeDiff =
      (GRADE_RANK[a.grade ?? ""] ?? 99) - (GRADE_RANK[b.grade ?? ""] ?? 99);
    if (gradeDiff !== 0) return gradeDiff * sign;
    return (rosterNumberValue(a.number) - rosterNumberValue(b.number)) * sign;
  }

  const aParts = nameParts(a.name);
  const bParts = nameParts(b.name);
  const nameDiff =
    key === "firstName"
      ? aParts.first.localeCompare(bParts.first, "en")
      : aParts.last.localeCompare(bParts.last, "en");
  if (nameDiff !== 0) return nameDiff * sign;
  return (rosterNumberValue(a.number) - rosterNumberValue(b.number)) * sign;
}

function SortButton({
  label,
  active,
  dir,
  onClick,
}: {
  label: string;
  active: boolean;
  dir: SortDir;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.14em] transition ${
        active ? "text-[#075C35]" : "text-[#4f5854] hover:text-[#090A0A]"
      }`}
      aria-pressed={active}
    >
      {label}
      <span aria-hidden className="inline-block w-3 text-[10px]">
        {active ? (dir === "asc" ? "↑" : "↓") : ""}
      </span>
    </button>
  );
}

function playerSecondaryLine(player: RosterPlayer) {
  const parts = [player.positions, player.grade].filter(Boolean);
  return parts.join(" · ");
}

type TeamRosterProps = {
  players: RosterPlayer[];
};

function TeamRoster({ players }: TeamRosterProps) {
  const [sortKey, setSortKey] = useState<SortKey>("number");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const hasPositions = players.some((player) => Boolean(player.positions?.trim()));
  const hasGrade = players.some((player) => Boolean(player.grade?.trim()));

  const sorted = useMemo(
    () => [...players].sort((a, b) => comparePlayers(a, b, sortKey, sortDir)),
    [players, sortKey, sortDir],
  );

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDir("asc");
  }

  const nameSortActive = sortKey === "firstName" || sortKey === "lastName";

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.18em] text-[#075C35]">
            Roster
          </h3>
          <p className="mt-1 text-sm text-[#4f5854]">
            {players.length} players
            {hasGrade ? " · sort by number, name, or grade" : " · sort by number or name"}
          </p>
        </div>
        <div
          className="hidden flex-wrap gap-1 rounded border border-[#C8CDD0] bg-[#F3F4F4] p-1 md:flex"
          role="group"
          aria-label="Sort roster"
        >
          <SortButton
            label="Number"
            active={sortKey === "number"}
            dir={sortDir}
            onClick={() => toggleSort("number")}
          />
          <SortButton
            label="First"
            active={sortKey === "firstName"}
            dir={sortDir}
            onClick={() => toggleSort("firstName")}
          />
          <SortButton
            label="Last"
            active={sortKey === "lastName"}
            dir={sortDir}
            onClick={() => toggleSort("lastName")}
          />
          {hasGrade ? (
            <SortButton
              label="Grade"
              active={sortKey === "grade"}
              dir={sortDir}
              onClick={() => toggleSort("grade")}
            />
          ) : null}
        </div>
      </div>

      <ul className="space-y-2 md:hidden">
        {sorted.map((player) => {
          const secondary = playerSecondaryLine(player);
          return (
            <li
              key={`${player.number}-${player.name}`}
              className="rounded border border-[#E5E7E7] bg-white px-3.5 py-3"
            >
              <div className="flex items-start gap-3">
                <p className="w-10 shrink-0 font-[family-name:var(--font-display)] text-xl tabular-nums leading-none text-[#075C35]">
                  #{player.number}
                </p>
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-display)] text-lg uppercase leading-tight tracking-tight text-[#090A0A]">
                    {player.name}
                  </p>
                  {secondary ? (
                    <p className="mt-1 text-sm text-[#4f5854]">{secondary}</p>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hidden overflow-hidden rounded border border-[#C8CDD0] bg-white md:block">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-[#C8CDD0] bg-[#E8EAEB]">
            <tr>
              <th scope="col" className="px-4 py-2.5">
                <SortButton
                  label="#"
                  active={sortKey === "number"}
                  dir={sortDir}
                  onClick={() => toggleSort("number")}
                />
              </th>
              <th scope="col" className="px-4 py-2.5">
                <div className="flex flex-wrap items-center gap-1">
                  <SortButton
                    label="First"
                    active={sortKey === "firstName"}
                    dir={sortDir}
                    onClick={() => toggleSort("firstName")}
                  />
                  <span className="text-[#C8CDD0]" aria-hidden>
                    /
                  </span>
                  <SortButton
                    label="Last"
                    active={sortKey === "lastName"}
                    dir={sortDir}
                    onClick={() => toggleSort("lastName")}
                  />
                  {!nameSortActive ? <span className="sr-only">Name</span> : null}
                </div>
              </th>
              {hasPositions ? (
                <th scope="col" className="px-4 py-2.5">
                  <span className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.14em] text-[#4f5854]">
                    Position
                  </span>
                </th>
              ) : null}
              {hasGrade ? (
                <th scope="col" className="px-4 py-2.5">
                  <SortButton
                    label="Grade"
                    active={sortKey === "grade"}
                    dir={sortDir}
                    onClick={() => toggleSort("grade")}
                  />
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {sorted.map((player, index) => (
              <tr
                key={`${player.number}-${player.name}`}
                className={`border-b border-[#E8EAEB] transition last:border-b-0 hover:bg-[#F3F4F4] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#F8F9F9]"
                }`}
              >
                <td className="px-4 py-2.5 font-[family-name:var(--font-display)] text-base tabular-nums text-[#075C35]">
                  {player.number}
                </td>
                <td className="px-4 py-2.5 font-medium text-[#090A0A]">{player.name}</td>
                {hasPositions ? (
                  <td className="px-4 py-2.5 text-[#4f5854]">{player.positions}</td>
                ) : null}
                {hasGrade ? (
                  <td className="px-4 py-2.5 text-[#313a36]">{player.grade}</td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RosterEmptyState({ teamName }: { teamName: string }) {
  return (
    <div>
      <h3 className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.18em] text-[#075C35]">
        Roster
      </h3>
      <div className="mt-4 rounded border border-dashed border-[#C8CDD0] bg-[#F8F9F9] px-5 py-8 text-center sm:px-8">
        <p className="font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight text-[#090A0A]">
          Roster Coming Soon
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4f5854]">
          The 2026 {teamName} roster will be posted here when it becomes available.
        </p>
      </div>
    </div>
  );
}

type TeamsDirectoryProps = {
  team: TeamProfile;
};

export function TeamsDirectory({ team }: TeamsDirectoryProps) {
  const scheduleHref = `/?view=team&team=${encodeURIComponent(team.scheduleTeamId)}#schedule`;
  const roster = team.roster ?? [];

  return (
    <section
      aria-labelledby={`team-heading-${team.id}`}
      className="hero-rise overflow-hidden rounded border border-[#C8CDD0] bg-white"
    >
      <div className="border-b border-[#C8CDD0] bg-[linear-gradient(135deg,#043D25_0%,#075C35_55%,#0a7a46_100%)] px-5 py-6 text-white sm:px-8 sm:py-7">
        <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.2em] text-white/75">
          {team.level}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2
            id={`team-heading-${team.id}`}
            className="font-[family-name:var(--font-display)] text-4xl uppercase tracking-tight sm:text-5xl"
          >
            {team.name}
          </h2>
          <Link
            href={scheduleHref}
            className="focus-ring inline-flex min-h-11 items-center justify-center rounded bg-white px-4 py-2.5 font-[family-name:var(--font-display)] text-sm uppercase tracking-wide text-[#043D25] transition hover:bg-[#F3F4F4]"
          >
            View {team.name} Schedule
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">{team.description}</p>
      </div>

      <div className="grid gap-0 lg:grid-cols-[minmax(15rem,18rem)_minmax(0,1fr)]">
        <aside className="space-y-6 border-b border-[#C8CDD0] bg-[#F8F9F9] px-5 py-6 sm:px-6 lg:border-b-0 lg:border-r">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.16em] text-[#4f5854]">
              Coaching Staff
            </h3>
            <p className="mt-3 font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.14em] text-[#075C35]">
              Head Coach
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight text-[#090A0A]">
              {team.headCoach.name}
            </p>
          </div>

          <div>
            <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.14em] text-[#075C35]">
              Assistant Coaches
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-[#313a36]">
              {team.assistantCoaches.map((coach) => (
                <li key={coach.name}>
                  <span className="sr-only">{coach.role}: </span>
                  {coach.name}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="px-5 py-6 sm:px-6 sm:py-7">
          {roster.length > 0 ? <TeamRoster players={roster} /> : <RosterEmptyState teamName={team.name} />}
        </div>
      </div>
    </section>
  );
}
