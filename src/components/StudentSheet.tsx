"use client";

import { useMemo, useState } from "react";
import type { StudentRegistration } from "@/lib/student-registrations";

export type StudentSortKey = "school_asc" | "name_asc" | "code_asc" | "number_asc";

export const STUDENT_SORT_OPTIONS: { value: StudentSortKey; label: string }[] = [
  { value: "school_asc", label: "School A–Z" },
  { value: "name_asc", label: "Name A–Z" },
  { value: "number_asc", label: "Student number" },
  { value: "code_asc", label: "Code A–Z" },
];

export const STUDENT_COLUMNS: {
  key: keyof StudentRegistration;
  label: string;
}[] = [
  { key: "verification_code", label: "Code" },
  { key: "student_number", label: "No." },
  { key: "student_name", label: "Student" },
  { key: "school", label: "School" },
  { key: "created_at", label: "Added" },
];

export function displayStudentValue(
  value: StudentRegistration[keyof StudentRegistration],
): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return new Date(value).toLocaleString();
  }
  return String(value);
}

export function filterStudentRows(
  rows: StudentRegistration[],
  search: string,
): StudentRegistration[] {
  const term = search.trim().toLowerCase();
  if (!term) return rows;
  return rows.filter((row) =>
    [
      row.verification_code,
      row.student_number,
      row.student_name,
      row.school,
    ].some((value) => value.toLowerCase().includes(term)),
  );
}

export function sortStudentRows(
  rows: StudentRegistration[],
  sortBy: StudentSortKey,
): StudentRegistration[] {
  const sorted = [...rows];
  switch (sortBy) {
    case "name_asc":
      return sorted.sort((a, b) => a.student_name.localeCompare(b.student_name));
    case "code_asc":
      return sorted.sort((a, b) =>
        a.verification_code.localeCompare(b.verification_code),
      );
    case "number_asc":
      return sorted.sort((a, b) =>
        a.student_number.localeCompare(b.student_number, undefined, {
          numeric: true,
        }),
      );
    case "school_asc":
    default:
      return sorted.sort(
        (a, b) =>
          a.school.localeCompare(b.school) ||
          a.student_number.localeCompare(b.student_number, undefined, {
            numeric: true,
          }),
      );
  }
}

function csvCell(value: StudentRegistration[keyof StudentRegistration]): string {
  return `"${displayStudentValue(value).replace(/"/g, '""')}"`;
}

export function downloadStudentCsv(
  rows: StudentRegistration[],
  search: string,
  sortBy: StudentSortKey,
): void {
  const visible = sortStudentRows(filterStudentRows(rows, search), sortBy);
  const header = STUDENT_COLUMNS.map((column) => csvCell(column.label)).join(",");
  const body = visible.map((row) =>
    STUDENT_COLUMNS.map((column) => csvCell(row[column.key])).join(","),
  );
  const blob = new Blob([[header, ...body].join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "oytf-student-registrations.csv";
  link.click();
  URL.revokeObjectURL(url);
}

type StudentSheetProps = {
  students: StudentRegistration[];
  search: string;
  sortBy: StudentSortKey;
  onSortChange: (sortBy: StudentSortKey) => void;
};

export default function StudentSheet({
  students,
  search,
  sortBy,
  onSortChange,
}: StudentSheetProps) {
  const [selectedId, setSelectedId] = useState<string | number | null>(null);

  const rows = useMemo(
    () => sortStudentRows(filterStudentRows(students, search), sortBy),
    [students, search, sortBy],
  );

  const selected = students.find((row) => row.id === selectedId) ?? null;

  return (
    <>
      <div className="oytf-admin-sheet">
        <div className="oytf-admin-sheet-bar">
          <span>STUDENT SHEET</span>
          <label className="oytf-admin-sort">
            Sort by
            <select
              value={sortBy}
              aria-label="Sort students"
              onChange={(event) => onSortChange(event.target.value as StudentSortKey)}
            >
              {STUDENT_SORT_OPTIONS.map((option) => (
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
                {STUDENT_COLUMNS.map((column) => (
                  <th key={column.key}>{column.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className={row.id === selectedId ? "is-active" : ""}
                  onClick={() => setSelectedId(row.id)}
                >
                  {STUDENT_COLUMNS.map((column) => (
                    <td key={column.key}>
                      {displayStudentValue(row[column.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <p className="oytf-admin-empty">No students yet.</p>
          )}
        </div>
      </div>

      {selected && (
        <div
          className="oytf-admin-modal-backdrop"
          role="presentation"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="oytf-admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="oytf-admin-modal-close"
              aria-label="Close student details"
              onClick={() => setSelectedId(null)}
            >
              ×
            </button>
            <span className="oytf-admin-eyebrow">STUDENT REGISTRATION</span>
            <h2 id="student-detail-title">{selected.student_name}</h2>
            <p className="oytf-admin-modal-code">{selected.verification_code}</p>
            <dl className="oytf-admin-modal-grid">
              <div>
                <dt>School</dt>
                <dd>{selected.school}</dd>
              </div>
              <div>
                <dt>Student number</dt>
                <dd>{selected.student_number}</dd>
              </div>
              <div>
                <dt>Added</dt>
                <dd>{new Date(selected.created_at).toLocaleString()}</dd>
              </div>
            </dl>
            <button
              type="button"
              className="oytf-button oytf-button--outline"
              onClick={() => setSelectedId(null)}
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </>
  );
}
