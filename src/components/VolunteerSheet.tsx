"use client";

import { useMemo } from "react";
import type { VolunteerRegistration } from "@/lib/volunteer-registrations";

export type VolunteerSortKey =
  | "created_desc"
  | "created_asc"
  | "name_asc"
  | "code_asc"
  | "team_asc"
  | "shirt_asc";

export const VOLUNTEER_SORT_OPTIONS: { value: VolunteerSortKey; label: string }[] = [
  { value: "created_desc", label: "Newest first" },
  { value: "created_asc", label: "Oldest first" },
  { value: "name_asc", label: "Name A–Z" },
  { value: "code_asc", label: "Code A–Z" },
  { value: "team_asc", label: "Team A–Z" },
  { value: "shirt_asc", label: "T-shirt size" },
];

export const VOLUNTEER_COLUMNS: {
  key: keyof VolunteerRegistration;
  label: string;
}[] = [
  { key: "verification_code", label: "Code" },
  { key: "full_name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "shirt_size", label: "T-shirt" },
  { key: "team", label: "Team" },
  { key: "skills", label: "Skills" },
  { key: "skill_level", label: "Skill level" },
  { key: "previous_volunteering", label: "Experience" },
  { key: "previous_details", label: "Experience details" },
  { key: "reassignment", label: "Team flexibility" },
  { key: "other_skill", label: "Other skill" },
  { key: "created_at", label: "Applied" },
];

export function displayVolunteerValue(
  value: VolunteerRegistration[keyof VolunteerRegistration],
): string {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.join("; ");
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return new Date(value).toLocaleString();
  }
  return String(value);
}

export function filterVolunteerRows(
  rows: VolunteerRegistration[],
  search: string,
): VolunteerRegistration[] {
  const term = search.trim().toLowerCase();
  if (!term) return rows;
  return rows.filter((row) =>
    [
      row.verification_code,
      row.full_name,
      row.email,
      row.whatsapp,
      row.team,
      row.skills.join(" "),
    ].some((value) => value.toLowerCase().includes(term)),
  );
}

export function sortVolunteerRows(
  rows: VolunteerRegistration[],
  sortBy: VolunteerSortKey,
): VolunteerRegistration[] {
  const sorted = [...rows];
  switch (sortBy) {
    case "created_asc":
      return sorted.sort((a, b) => a.created_at.localeCompare(b.created_at));
    case "name_asc":
      return sorted.sort((a, b) => a.full_name.localeCompare(b.full_name));
    case "code_asc":
      return sorted.sort((a, b) =>
        a.verification_code.localeCompare(b.verification_code),
      );
    case "team_asc":
      return sorted.sort((a, b) => a.team.localeCompare(b.team));
    case "shirt_asc":
      return sorted.sort((a, b) => a.shirt_size.localeCompare(b.shirt_size));
    case "created_desc":
    default:
      return sorted.sort((a, b) => b.created_at.localeCompare(a.created_at));
  }
}

function csvCell(value: VolunteerRegistration[keyof VolunteerRegistration]): string {
  return `"${displayVolunteerValue(value).replace(/"/g, '""')}"`;
}

export function downloadVolunteerCsv(
  rows: VolunteerRegistration[],
  search: string,
  sortBy: VolunteerSortKey,
): void {
  const visible = sortVolunteerRows(filterVolunteerRows(rows, search), sortBy);
  const header = VOLUNTEER_COLUMNS.map((column) => csvCell(column.label)).join(",");
  const body = visible.map((row) =>
    VOLUNTEER_COLUMNS.map((column) => csvCell(row[column.key])).join(","),
  );
  const blob = new Blob([[header, ...body].join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "oytf-volunteer-applications.csv";
  link.click();
  URL.revokeObjectURL(url);
}

type VolunteerSheetProps = {
  volunteers: VolunteerRegistration[];
  search: string;
  sortBy: VolunteerSortKey;
  onSortChange: (sortBy: VolunteerSortKey) => void;
  onEdit: (record: VolunteerRegistration) => void;
};

export default function VolunteerSheet({
  volunteers,
  search,
  sortBy,
  onSortChange,
  onEdit,
}: VolunteerSheetProps) {
  const rows = useMemo(
    () => sortVolunteerRows(filterVolunteerRows(volunteers, search), sortBy),
    [volunteers, search, sortBy],
  );

  return (
    <>
      <div className="oytf-admin-sheet">
        <div className="oytf-admin-sheet-bar">
          <span>VOLUNTEER SHEET</span>
          <label className="oytf-admin-sort">
            Sort by
            <select
              value={sortBy}
              aria-label="Sort volunteer applications"
              onChange={(event) => onSortChange(event.target.value as VolunteerSortKey)}
            >
              {VOLUNTEER_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <span>
            {rows.length} row{rows.length === 1 ? "" : "s"}
          </span>
        </div>
        <div className="oytf-admin-sheet-scroll">
          <table>
            <thead>
              <tr>
                <th className="oytf-admin-row-number">#</th>
                {VOLUNTEER_COLUMNS.map((column) => (
                  <th
                    key={column.key}
                    className={
                      column.key === "verification_code"
                        ? "oytf-admin-code-cell"
                        : undefined
                    }
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.id} onClick={() => onEdit(row)}>
                  <td className="oytf-admin-row-number">{index + 1}</td>
                  {VOLUNTEER_COLUMNS.map((column) => (
                    <td
                      key={column.key}
                      className={
                        column.key === "verification_code"
                          ? "oytf-admin-code-cell"
                          : undefined
                      }
                    >
                      {displayVolunteerValue(row[column.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <p className="oytf-admin-empty">No volunteer applications yet.</p>
          )}
        </div>
      </div>
    </>
  );
}
