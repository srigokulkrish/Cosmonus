import type { Metadata } from "next";
import { LinkRows, PageTitle } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { menus } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found", description: "There is nothing at this address on cosmonus.com." };

export default function NotFound() {
  return (
    <>
      <PageTitle title="There is nothing at this address." lead="The page may have moved when we rebuilt the site. These lead to everything we have.">
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </PageTitle>
      <section aria-label="Main sections" className="shell pb-[clamp(60px,7.5vw,120px)]">
        <LinkRows items={menus.map((m) => ({ href: m.href, title: m.label, body: m.desc }))} />
      </section>
    </>
  );
}
