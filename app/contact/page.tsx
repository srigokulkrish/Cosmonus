import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, ContactFormFromQuery } from "@/components/contact/ContactForm";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact: start a project or ask us anything",
  description: "Talk to Cosmonus about a technology project, a Studio project, StayOnMap or Happenous, a partnership or joining the team.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="shell grid12 gap-y-14 pt-[clamp(48px,7vw,112px)] pb-[clamp(60px,7.5vw,120px)]">
      <header className="flex flex-col items-start gap-8 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
        <h1 className="t-h1 metal lg:!text-[clamp(56px,5.6vw,88px)]">{home.contact.title}</h1>
        <p className="t-lead max-w-[34ch] text-dim">Tell us what you have in mind. A person reads every message.</p>
        <p className="t-body">
          <span className="block text-dim">Or write directly</span>
          <a href={`mailto:${site.contactEmail}`} className="link inline-flex min-h-11 items-center text-[clamp(20px,1.8vw,26px)] tracking-[-0.02em]">{site.contactEmail}</a>
        </p>
      </header>
      <div className="min-w-0 lg:col-span-6 lg:col-start-7">
        <Suspense fallback={<ContactForm />}><ContactFormFromQuery /></Suspense>
      </div>
    </div>
  );
}
