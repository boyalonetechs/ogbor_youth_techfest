import { EVENT_LOGO_URL } from "@/lib/event-email-template";

export const SKILL_UP_REGISTRATION_URL =
  "https://ogboryouthtechfest.dphubandtech.com/skill-up";

export const SKILL_UP_WHATSAPP_URL =
  "https://chat.whatsapp.com/FtEHWRmw0GVDWbDvrQ9I5L?s=cl&p=a&iam=2";

const INK = "#050b06";
const SUN = "#fae01a";
const FOREST = "#00592d";
const PAPER = "#ffffff";
const MIST = "#f2f1e8";
const MUTED = "#63655c";
const FOOTER_MUTED = "#a8a99f";

const DISPLAY_FONT = "'Space Grotesk', 'Helvetica Neue', Arial, sans-serif";
const BODY_FONT = "'Nunito', 'Segoe UI', Arial, sans-serif";

const TRACKS = [
  "Digital Marketing",
  "Graphic Design",
  "AI Video and Image Generation",
  "Web Development",
  "Data Analytics",
  "Video Editing",
] as const;

const trackRows = TRACKS.map(
  (track, index) => `
                  <tr>
                    <td width="34" valign="top" style="padding:7px 0;font-family:${DISPLAY_FONT};font-size:13px;font-weight:800;color:${FOREST};">
                      ${String(index + 1).padStart(2, "0")}
                    </td>
                    <td valign="top" style="padding:7px 0;font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:${INK};">
                      ${track}
                    </td>
                  </tr>`,
).join("");

export function buildSkillUpEmailHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SKILL-UP Saturday Programme</title>
</head>
<body style="margin:0;padding:0;background-color:${SUN};font-family:${BODY_FONT};">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${SUN};padding:28px 12px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:${PAPER};border:2px solid ${INK};box-shadow:8px 8px 0 ${FOREST};">
          <tr>
            <td align="center" style="background:${INK};padding:34px 28px 30px;">
              <img src="${EVENT_LOGO_URL}" alt="Ogbor Youth Tech Fest" width="220" style="display:block;max-width:220px;height:auto;margin:0 auto 20px;" />
              <p style="margin:0 0 12px;font-family:${DISPLAY_FONT};font-size:11px;font-weight:800;letter-spacing:2.5px;text-transform:uppercase;color:${SUN};">
                Digital Productivity Hub presents
              </p>
              <h1 style="margin:0;font-family:${DISPLAY_FONT};font-size:32px;line-height:1.06;font-weight:800;letter-spacing:-1px;color:${PAPER};text-transform:uppercase;">
                SKILL-UP<br />
                <span style="color:${SUN};">Saturday Programme</span>
              </h1>
              <p style="margin:14px 0 0;font-family:${BODY_FONT};font-size:14px;line-height:1.6;color:${MIST};">
                Eight Saturdays of practical digital skills
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:36px 30px 34px;color:${INK};">
              <p style="margin:0 0 16px;font-family:${BODY_FONT};font-size:15px;line-height:1.75;color:${INK};">
                Hello,
              </p>

              <p style="margin:0 0 18px;font-family:${BODY_FONT};font-size:15px;line-height:1.75;color:${MUTED};">
                Thank you once again for being part of <strong style="color:${INK};">Ogbor Youth Tech Fest 2026</strong>. We hope you had a great experience, made useful connections and left with fresh ideas about the opportunities available in the digital world.
              </p>

              <p style="margin:0 0 24px;font-family:${BODY_FONT};font-size:15px;line-height:1.75;color:${MUTED};">
                As we continue from where the event ended, we are excited to introduce the <strong style="color:${FOREST};">SKILL-UP Saturday Programme</strong>, an eight-Saturday practical training initiative designed to help young people develop valuable digital skills and explore ways to turn those skills into real opportunities.
              </p>

              <h2 style="margin:0 0 6px;font-family:${DISPLAY_FONT};font-size:22px;line-height:1.2;font-weight:800;letter-spacing:-0.4px;text-transform:uppercase;color:${INK};">
                Six areas of training
              </h2>
              <p style="margin:0 0 14px;font-family:${BODY_FONT};font-size:15px;line-height:1.75;color:${MUTED};">
                The programme will offer training in six areas:
              </p>

              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${MIST};border:2px solid ${INK};box-shadow:4px 4px 0 ${INK};">
                <tr>
                  <td style="padding:18px 24px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      ${trackRows}
                    </table>
                  </td>
                </tr>
              </table>

              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;background:${SUN};border:2px solid ${INK};border-left:6px solid ${FOREST};">
                <tr>
                  <td align="center" style="padding:24px 22px;">
                    <p style="margin:0 0 8px;font-family:${DISPLAY_FONT};font-size:18px;font-weight:800;color:${INK};text-transform:uppercase;">
                      Interested in participating?
                    </p>
                    <p style="margin:0 0 18px;font-family:${BODY_FONT};font-size:14px;line-height:1.7;color:${INK};">
                      Complete the registration form through the link below.
                    </p>
                    <a href="${SKILL_UP_REGISTRATION_URL}" style="display:inline-block;border:2px solid ${INK};background:${INK};color:${PAPER};font-family:${DISPLAY_FONT};font-size:12px;font-weight:800;letter-spacing:1px;text-decoration:none;text-transform:uppercase;padding:13px 24px;">
                      Register for SKILL-UP
                    </a>
                    <p style="margin:14px 0 0;font-family:${BODY_FONT};font-size:12px;line-height:1.6;color:${INK};">
                      <a href="${SKILL_UP_REGISTRATION_URL}" style="color:${FOREST};text-decoration:underline;word-break:break-all;">${SKILL_UP_REGISTRATION_URL}</a>
                    </p>
                  </td>
                </tr>
              </table>

              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;background:${FOREST};border:2px solid ${INK};">
                <tr>
                  <td align="center" style="padding:24px 22px;">
                    <p style="margin:0 0 10px;font-family:${DISPLAY_FONT};font-size:16px;font-weight:800;line-height:1.4;color:${PAPER};">
                      Join the SKILL-UP Saturday WhatsApp group
                    </p>
                    <p style="margin:0 0 18px;font-family:${BODY_FONT};font-size:13px;line-height:1.7;color:${MIST};">
                      If you are interested and have not joined already, join us for programme updates, registration information, training arrangements and other important announcements.
                    </p>
                    <a href="${SKILL_UP_WHATSAPP_URL}" style="display:inline-block;border:2px solid ${INK};background:${SUN};color:${INK};font-family:${DISPLAY_FONT};font-size:12px;font-weight:800;letter-spacing:1px;text-decoration:none;text-transform:uppercase;padding:13px 22px;">
                      Join the WhatsApp Group
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:28px 0 18px;font-family:${BODY_FONT};font-size:15px;line-height:1.75;color:${MUTED};">
                Please stay connected to our WhatsApp community and check your email regularly so you don&apos;t miss important updates or opportunities.
              </p>

              <p style="margin:0 0 24px;font-family:${BODY_FONT};font-size:15px;line-height:1.75;color:${MUTED};">
                Thank you for being part of this community. We look forward to seeing you take the next step with SKILL-UP Saturday.
              </p>

              <p style="margin:0;font-family:${BODY_FONT};font-size:14px;line-height:1.75;color:${MUTED};">
                Warm regards,<br />
                <strong style="color:${INK};">The Ogbor Youth Tech Fest 2026 Organising Team</strong>
              </p>
            </td>
          </tr>

          <tr>
            <td align="center" style="background:${INK};border-top:2px solid ${SUN};padding:26px 20px;color:${PAPER};">
              <p style="margin:0 0 8px;font-family:${DISPLAY_FONT};font-size:10px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:${SUN};">
                Questions? Contact us
              </p>
              <p style="margin:0;font-family:${BODY_FONT};font-size:12px;line-height:1.8;color:${PAPER};">
                <a href="mailto:ogboryouthtechfest@gmail.com" style="color:${SUN};text-decoration:underline;">ogboryouthtechfest@gmail.com</a>
                <br />
                <a href="tel:+2348063917367" style="color:${SUN};text-decoration:none;">09012601449</a>
              </p>
              <p style="margin:20px 0 0;font-family:${BODY_FONT};font-size:11px;color:${FOOTER_MUTED};">
                © 2026 Ogbor Youth Tech Fest. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
