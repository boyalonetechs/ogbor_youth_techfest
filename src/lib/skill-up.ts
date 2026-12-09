/**
 * Shared SKILL-UP registration field definitions and validation.
 *
 * This module is safe to import from both client components and server route
 * handlers, so the browser and the API enforce the exact same rules.
 */

export const SKILL_UP_OPTIONS = {
  residences: [
    "Ogbor-Hill",
    "Osisioma/Abayi",
    "Umungasi/Aba-Owerri Road",
    "Ariaria & Faulks Road axis",
    "Aba Central/Central Business District",
    "Other",
  ],
  tracks: [
    "Digital Marketing",
    "Graphic Design",
    "AI Video and Image Generation",
    "Web Development",
    "Data Analytics",
    "Video Editing",
  ],
} as const;

export const SKILL_UP_PAYMENT = {
  amount: "₦20,000",
  accountNumber: "1029791809",
  accountName: "Digital Productivity Hub and Tech Ltd.",
  bank: "UBA",
} as const;

export type SkillUpPaymentChoice = "register" | "pay_now";

export const SKILL_UP_RECEIPT = {
  maxBytes: 5 * 1024 * 1024,
  maxLabel: "5 MB",
  allowedTypes: [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
    "image/gif",
    "image/heic",
    "image/heif",
    "application/pdf",
  ],
} as const;

export function isAllowedReceiptType(type: string): boolean {
  return (SKILL_UP_RECEIPT.allowedTypes as readonly string[]).includes(type);
}

export function sanitizeReceiptFileName(name: string): string {
  const cleaned = name.replace(/[^\w.\-() ]+/g, "_").trim();
  return (cleaned || "payment-receipt").slice(0, 200);
}

export const SKILL_UP_WHATSAPP_URL =
  "https://chat.whatsapp.com/FtEHWRmw0GVDWbDvrQ9I5L?s=cl&p=a&iam=2";

export type SkillUpFormValues = {
  fullName: string;
  whatsapp: string;
  email: string;
  residence: string;
  otherResidence: string;
  track: string;
  additionalInfo: string;
  paymentChoice: SkillUpPaymentChoice | "";
};

export type SkillUpFieldErrors = Partial<
  Record<keyof SkillUpFormValues, string>
>;

export type SkillUpValidationResult =
  | { ok: true; data: SkillUpFormValues }
  | { ok: false; errors: SkillUpFieldErrors };

export function emptySkillUpForm(
  paymentChoice: SkillUpPaymentChoice | "" = "",
): SkillUpFormValues {
  return {
    fullName: "",
    whatsapp: "",
    email: "",
    residence: "",
    otherResidence: "",
    track: "",
    additionalInfo: "",
    paymentChoice,
  };
}

function readString(
  source: Record<string, unknown>,
  key: keyof SkillUpFormValues,
  maxLength = 500,
): string {
  const value = source[key];
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isOneOf(value: string, options: readonly string[]): boolean {
  return options.includes(value);
}

export function validateSkillUpForm(input: unknown): SkillUpValidationResult {
  const source =
    input && typeof input === "object" && !Array.isArray(input)
      ? (input as Record<string, unknown>)
      : {};

  const data: SkillUpFormValues = {
    fullName: readString(source, "fullName", 200),
    whatsapp: readString(source, "whatsapp", 40),
    email: readString(source, "email", 320).toLowerCase(),
    residence: readString(source, "residence"),
    otherResidence: readString(source, "otherResidence", 200),
    track: readString(source, "track"),
    additionalInfo: readString(source, "additionalInfo", 2000),
    paymentChoice:
      source.paymentChoice === "pay_now"
        ? "pay_now"
        : source.paymentChoice === "register"
          ? "register"
          : "",
  };

  const errors: SkillUpFieldErrors = {};

  if (!data.fullName) errors.fullName = "This field is required.";
  if (!data.whatsapp) errors.whatsapp = "This field is required.";
  if (!data.email) errors.email = "This field is required.";
  if (!data.residence) errors.residence = "This field is required.";
  if (!data.track) errors.track = "This field is required.";
  if (!data.paymentChoice) {
    errors.paymentChoice = "Choose how you want to register.";
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (data.whatsapp) {
    const digits = data.whatsapp.replace(/\D/g, "");
    if (!/^[+\d()\s-]+$/.test(data.whatsapp) || digits.length < 7) {
      errors.whatsapp = "Enter a valid WhatsApp number.";
    }
  }

  if (data.residence && !isOneOf(data.residence, SKILL_UP_OPTIONS.residences)) {
    errors.residence = "Choose one of the listed options.";
  }

  if (
    data.residence === "Other" &&
    !data.otherResidence
  ) {
    errors.otherResidence = "Please tell us where you reside.";
  }

  if (data.track && !isOneOf(data.track, SKILL_UP_OPTIONS.tracks)) {
    errors.track = "Choose one of the six training tracks.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data };
}
