/** What the contact form sends, checked by the same rules in the browser and on the server. */
export type Enquiry = { name: string; email: string; phone: string; message: string };
export type EnquiryField = keyof Enquiry;

export const enquiryMax: Record<EnquiryField, number> = { name: 120, email: 200, phone: 40, message: 5000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The fields that need attention, in the order they appear. The phone number may be empty. */
export function enquiryProblems(v: Enquiry): EnquiryField[] {
  const digits = v.phone.replace(/\D/g, "").length;
  const wrong: Record<EnquiryField, boolean> = {
    name: !v.name,
    email: !EMAIL.test(v.email),
    phone: !!v.phone && (!/^[+()\d\s.-]+$/.test(v.phone) || digits < 7 || digits > 15),
    message: !v.message,
  };
  return (Object.keys(wrong) as EnquiryField[]).filter((k) => wrong[k] || v[k].length > enquiryMax[k]);
}
