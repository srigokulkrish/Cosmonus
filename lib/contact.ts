/** What the contact form sends, checked by the same rules in the browser and on the server. */

/** What someone can ask for. `work` opens the questions that only matter for a project. */
export const needs = [
  { id: "design", label: "UI/UX design", work: true },
  { id: "website", label: "Website", work: true },
  { id: "app", label: "Mobile or web app", work: true },
  { id: "ai", label: "AI and automation", work: true },
  { id: "photography", label: "Photography", work: true },
  { id: "film", label: "Film and animation", work: true },
  { id: "content", label: "Content and social", work: true },
  { id: "support", label: "Help with StayOnMap or Happenous", work: false },
  { id: "careers", label: "Joining the team", work: false },
  { id: "other", label: "Something else", work: false },
] as const;
export type Need = (typeof needs)[number]["id"];

export const times = ["As soon as possible", "In one to three months", "Later", "No date yet"] as const;

/** Written answers. Name, email and message are needed; the rest may be empty. */
export type Enquiry = { message: string; budget: string; link: string; name: string; company: string; email: string; phone: string };
export type EnquiryField = keyof Enquiry;

/** In the order they appear on the page. */
export const enquiryMax: Record<EnquiryField, number> = { message: 5000, budget: 120, link: 300, name: 120, company: 160, email: 200, phone: 40 };
export const enquiryFields = Object.keys(enquiryMax) as EnquiryField[];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The fields that need attention, in the order they appear. */
export function enquiryProblems(v: Enquiry): EnquiryField[] {
  const digits = v.phone.replace(/\D/g, "").length;
  const wrong: Partial<Record<EnquiryField, boolean>> = {
    message: !v.message,
    name: !v.name,
    email: !EMAIL.test(v.email),
    phone: !!v.phone && (!/^[+()\d\s.-]+$/.test(v.phone) || digits < 7 || digits > 15),
  };
  return enquiryFields.filter((k) => wrong[k] || v[k].length > enquiryMax[k]);
}

/** The subject and text of the email we get, and of the one a visitor can send themselves if ours fails. */
export function enquiryEmail(v: Enquiry, chosen: readonly string[], when: string, fallback: string) {
  const asked = needs.filter((n) => chosen.includes(n.id)).map((n) => n.label);
  const about = asked.join(", ") || fallback;
  const rows = [
    ["About", about],
    ["When", (times as readonly string[]).includes(when) ? when : ""],
    ["Budget", v.budget],
    ["Link", v.link],
    ["Name", v.name],
    ["Company", v.company],
    ["Email", v.email],
    ["Phone", v.phone],
  ].filter(([, value]) => value);
  return { subject: `${asked.length > 2 ? `${asked[0]} and ${asked.length - 1} more` : about}, from ${v.name}`, text: `${v.message}\n\n${rows.map((r) => r.join(": ")).join("\n")}` };
}
