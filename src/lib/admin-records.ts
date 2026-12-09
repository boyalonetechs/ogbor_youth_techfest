export type AdminRecordKind = "attendee" | "volunteer" | "skill_up";

export type AdminRecordFieldType =
  | "text"
  | "email"
  | "tel"
  | "textarea"
  | "list";

export type AdminRecordField = {
  key: string;
  label: string;
  type: AdminRecordFieldType;
};

export const ADMIN_RECORD_FIELDS: Record<
  AdminRecordKind,
  AdminRecordField[]
> = {
  attendee: [
    { key: "full_name", label: "Full name", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "phone", label: "Phone", type: "tel" },
    { key: "age_range", label: "Age range", type: "text" },
    { key: "gender", label: "Gender", type: "text" },
    { key: "residence", label: "Location", type: "text" },
    { key: "current_description", label: "Status", type: "text" },
    { key: "other_description", label: "Other description", type: "text" },
    { key: "digital_skills", label: "Digital skills", type: "list" },
    { key: "other_skill", label: "Other skill", type: "text" },
    { key: "skill_level", label: "Skill level", type: "text" },
    { key: "follow_up_training", label: "Follow-up training", type: "text" },
    { key: "learning_styles", label: "Learning styles", type: "list" },
    { key: "device_access", label: "Device access", type: "list" },
    { key: "digital_earnings", label: "Digital earnings", type: "text" },
    { key: "event_hopes", label: "Event hopes", type: "list" },
    { key: "heard_about", label: "Heard about", type: "list" },
    { key: "other_heard_about", label: "Other heard about", type: "text" },
    { key: "friends_invited", label: "Friends invited", type: "text" },
    { key: "future_updates", label: "Future updates", type: "text" },
    { key: "reminder_channel", label: "Reminder channel", type: "text" },
    { key: "additional_info", label: "Notes", type: "textarea" },
    { key: "email_sent_note", label: "Email note", type: "text" },
  ],
  volunteer: [
    { key: "full_name", label: "Full name", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "whatsapp", label: "WhatsApp", type: "tel" },
    { key: "shirt_size", label: "T-shirt size", type: "text" },
    { key: "previous_volunteering", label: "Previous volunteering", type: "text" },
    { key: "previous_details", label: "Experience details", type: "textarea" },
    { key: "team", label: "Team", type: "text" },
    { key: "reassignment", label: "Team flexibility", type: "text" },
    { key: "skills", label: "Skills", type: "list" },
    { key: "other_skill", label: "Other skill", type: "text" },
    { key: "skill_level", label: "Skill level", type: "text" },
  ],
  skill_up: [
    { key: "full_name", label: "Full name", type: "text" },
    { key: "whatsapp", label: "WhatsApp", type: "tel" },
    { key: "email", label: "Email", type: "email" },
    { key: "residence", label: "Residence", type: "text" },
    { key: "other_residence", label: "Other residence", type: "text" },
    { key: "track", label: "Track", type: "text" },
    { key: "payment_choice", label: "Payment option (pay_now / register)", type: "text" },
    { key: "additional_info", label: "Notes", type: "textarea" },
  ],
};

export function isAdminRecordKind(value: unknown): value is AdminRecordKind {
  return value === "attendee" || value === "volunteer" || value === "skill_up";
}
