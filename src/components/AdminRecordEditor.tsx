"use client";

import { useState, type FormEvent } from "react";
import {
  ADMIN_RECORD_FIELDS,
  type AdminRecordField,
  type AdminRecordKind,
} from "@/lib/admin-records";
import type { Registration } from "@/lib/registrations";
import type { VolunteerRegistration } from "@/lib/volunteer-registrations";
import type { SkillUpRegistration } from "@/lib/skill-up-registrations";

type AdminRecord = Registration | VolunteerRegistration | SkillUpRegistration;

type AdminRecordEditorProps = {
  kind: AdminRecordKind;
  record: AdminRecord;
  onClose: () => void;
  onSaved: (record: AdminRecord) => void;
  onDeleted: (id: string | number) => void;
};

const FIELD_CLASS = "oytf-admin-edit-input";

const KIND_LABEL: Record<AdminRecordKind, string> = {
  attendee: "attendee",
  volunteer: "volunteer",
  skill_up: "Skill-Up",
};

function getRecordName(record: AdminRecord): string {
  return record.full_name;
}

function getFieldValue(record: AdminRecord, field: AdminRecordField): string {
  const value = (record as unknown as Record<string, unknown>)[field.key];

  if (field.type === "list") {
    return Array.isArray(value) ? value.map(String).join(", ") : "";
  }

  return typeof value === "string" ? value : "";
}

export default function AdminRecordEditor({
  kind,
  record,
  onClose,
  onSaved,
  onDeleted,
}: AdminRecordEditorProps) {
  const fields = ADMIN_RECORD_FIELDS[kind];
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      fields.map((field) => [field.key, getFieldValue(record, field)]),
    ),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  function update(key: string, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setError("");
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/admin/records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, id: record.id, updates: values }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        record?: AdminRecord;
      };

      if (!response.ok || !data.record) {
        setError(data.error ?? "Could not save those changes.");
        return;
      }

      onSaved(data.record);
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/admin/records", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, id: record.id }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Could not delete that record.");
        return;
      }

      onDeleted(record.id);
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="oytf-admin-modal-backdrop"
      role="presentation"
      onClick={() => {
        if (!busy) onClose();
      }}
    >
      <div
        className="oytf-admin-modal oytf-admin-modal--editor"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`admin-edit-${kind}-title`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="oytf-admin-modal-close"
          aria-label={`Close ${kind} editor`}
          onClick={onClose}
          disabled={busy}
        >
          ×
        </button>
        <span className="oytf-admin-eyebrow">
          ADMIN · EDIT {KIND_LABEL[kind].toUpperCase()}
        </span>
        <h2 id={`admin-edit-${kind}-title`}>
          {getRecordName(record) || `Edit ${KIND_LABEL[kind]}`}
        </h2>
        {"verification_code" in record && record.verification_code ? (
          <p className="oytf-admin-modal-code">{record.verification_code}</p>
        ) : (
          <p className="oytf-admin-modal-code">Record #{String(record.id)}</p>
        )}
        <p className="oytf-admin-modal-note">
          Changes save directly to the database. Delete removes this record
          permanently.
        </p>

        <form className="oytf-admin-edit-form" onSubmit={handleSave}>
          <div className="oytf-manual-grid">
            {fields.map((field) => {
              const id = `admin-edit-${kind}-${field.key}`;

              return (
                <div
                  className={`oytf-manual-field ${
                    field.type === "textarea" ? "oytf-manual-field--wide" : ""
                  }`}
                  key={field.key}
                >
                  <label htmlFor={id}>{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={id}
                      rows={3}
                      className={`${FIELD_CLASS} resize-y`}
                      value={values[field.key] ?? ""}
                      onChange={(event) => update(field.key, event.target.value)}
                    />
                  ) : (
                    <input
                      id={id}
                      type={
                        field.type === "email"
                          ? "email"
                          : field.type === "tel"
                            ? "tel"
                            : "text"
                      }
                      className={FIELD_CLASS}
                      value={values[field.key] ?? ""}
                      placeholder={
                        field.type === "list"
                          ? "Separate multiple values with commas"
                          : undefined
                      }
                      autoComplete="off"
                      onChange={(event) => update(field.key, event.target.value)}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {error && (
            <p className="oytf-admin-error" role="alert">
              {error}
            </p>
          )}

          {confirmDelete ? (
            <div className="oytf-admin-delete-confirm" role="alert">
              <p>
                Delete this {KIND_LABEL[kind]} record permanently? This cannot be
                undone.
              </p>
              <div className="oytf-admin-edit-actions">
                <button
                  type="button"
                  className="oytf-button oytf-button--danger"
                  onClick={() => void handleDelete()}
                  disabled={busy}
                >
                  {busy ? "DELETING…" : "YES, DELETE"}
                </button>
                <button
                  type="button"
                  className="oytf-button oytf-button--outline"
                  onClick={() => setConfirmDelete(false)}
                  disabled={busy}
                >
                  CANCEL
                </button>
              </div>
            </div>
          ) : (
            <div className="oytf-admin-edit-actions">
              <button type="submit" className="oytf-button" disabled={busy}>
                {busy ? "SAVING…" : "SAVE CHANGES"}
              </button>
              <button
                type="button"
                className="oytf-button oytf-button--danger"
                onClick={() => setConfirmDelete(true)}
                disabled={busy}
              >
                DELETE
              </button>
              <button
                type="button"
                className="oytf-button oytf-button--outline"
                onClick={onClose}
                disabled={busy}
              >
                CLOSE
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
