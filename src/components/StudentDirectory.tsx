"use client";

import { useMemo, useState } from "react";
import type { StudentRegistration } from "@/lib/student-registrations";
import "./student-directory.css";

type StudentDirectoryProps = {
  students: StudentRegistration[];
};

export default function StudentDirectory({ students }: StudentDirectoryProps) {
  const [term, setTerm] = useState("");
  const [copiedCode, setCopiedCode] = useState("");

  const groups = useMemo(() => {
    const cleanTerm = term.trim().toLowerCase();
    const matching = cleanTerm
      ? students.filter((student) =>
          [
            student.student_name,
            student.school,
            student.verification_code,
            student.student_number,
          ].some((value) => value.toLowerCase().includes(cleanTerm)),
        )
      : students;

    const bySchool = new Map<string, StudentRegistration[]>();
    for (const student of matching) {
      const group = bySchool.get(student.school) ?? [];
      group.push(student);
      bySchool.set(student.school, group);
    }
    return [...bySchool.entries()];
  }, [students, term]);

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
    } catch {
      setCopiedCode("");
    }
  }

  return (
    <div className="oytf-students">
      <div className="oytf-students-toolbar">
        <label htmlFor="student-search">Find a student</label>
        <input
          id="student-search"
          type="search"
          value={term}
          placeholder="Search by name, school or code…"
          onChange={(event) => setTerm(event.target.value)}
        />
        <span>
          {groups.reduce((count, group) => count + group[1].length, 0)} of{" "}
          {students.length} students
        </span>
      </div>

      {groups.length === 0 ? (
        <p className="oytf-students-empty">No students match that search.</p>
      ) : (
        <div className="oytf-students-groups">
          {groups.map(([school, group]) => (
            <section className="oytf-students-group" key={school}>
              <div className="oytf-students-group-heading">
                <h2>{school}</h2>
                <span>
                  {group.length} student{group.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="oytf-students-grid">
                {group.map((student) => (
                  <article className="oytf-student-card" key={student.verification_code}>
                    <span className="oytf-student-number">
                      NO. {student.student_number}
                    </span>
                    <h3>{student.student_name}</h3>
                    <div className="oytf-student-code">
                      <span>REGISTRATION CODE</span>
                      <strong>{student.verification_code}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => void copyCode(student.verification_code)}
                    >
                      {copiedCode === student.verification_code
                        ? "COPIED ✓"
                        : "COPY CODE ⧉"}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
