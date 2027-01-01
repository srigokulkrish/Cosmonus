import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, ContactFormFromQuery } from "@/components/contact/ContactForm";
import { contact } from "@/content/contact";
import { home } from "@/content/home";
import { Scene } from "@/components/scenes/Scene";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact: start a project or ask us anything",
  description: "Talk to Cosmonus in Chennai, India, about a technology or Studio project, StayOnMap or Happenous, a partnership or joining the team.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      {/* The scene stays in this band: nothing moves behind the form. */}
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 max-lg:top-[38%]">
          <Scene name="signal" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-bg to-transparent" />
        </div>
        <div className="shell flex min-h-[clamp(430px,52svh,560px)] flex-col pt-[clamp(40px,5vw,80px)] pb-10 lg:justify-center lg:pt-10">
          <h1 className="t-h1 metal max-w-[6em]">{home.contact.title}</h1>
        </div>
      </header>
      <div className="shell grid12 gap-y-14 pt-[clamp(24px,3vw,48px)] pb-[clamp(60px,7.5vw,120px)]">
        <div className="flex flex-col items-start gap-8 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="t-lead max-w-[34ch] text-dim">{contact.lead}</p>
          <p className="t-body">
            <span className="block pb-4 text-dim">{contact.place}</span>
            <span className="block text-dim">{contact.direct}</span>
            <a href={`mailto:${site.contactEmail}`} className="link inline-flex min-h-11 items-center text-[clamp(20px,1.8vw,26px)] tracking-[-0.02em]">{site.contactEmail}</a>
          </p>
        </div>
        <div className="min-w-0 lg:col-span-8">
          <Suspense fallback={<ContactForm />}><ContactFormFromQuery /></Suspense>
        </div>
      </div>
    </>
  );
}
