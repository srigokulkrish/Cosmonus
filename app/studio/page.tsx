import Image from "next/image";
import { JsonLd } from "@/components/site/JsonLd";
import { BehindLens } from "@/components/studio/BehindLens";
import { Carousel, Slide } from "@/components/studio/Carousel";
import { Formats } from "@/components/studio/Formats";
import { Manifesto } from "@/components/studio/Manifesto";
import { Pipeline } from "@/components/studio/Pipeline";
import { ServiceList } from "@/components/studio/ServiceList";
import { ServiceStack } from "@/components/studio/ServiceStack";
import { Craft, StudioCta, StudioFaq } from "@/components/studio/StudioClose";
import { StudioHero } from "@/components/studio/StudioHero";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { studioPage as c } from "@/content/studio";
import { posterFor } from "@/lib/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: c.meta.title, description: c.meta.description, path: "/studio" });

/**
 * Studio landing — the one dark page on the site (owner, 2026-12-31: "a whole new dimension … a creative studio
 * with AI"). Hero film → manifesto → the photographer with the camera → giant service list → stacked service cards → photo carousel with exposure
 * settings → how AI and people share the work → video carousel → three formats → practice pages → FAQ → closing
 * panel. Every image and video appears once (owner rule).
 */
export default function StudioPage() {
  return (
    <div className="studio-dark bg-footer text-white">
      <JsonLd data={breadcrumbJsonLd([{ name: "Studio", path: "/studio" }])} />
      <StudioHero {...c.hero} poster={posterFor(c.hero.video)} href={c.cta.href} action={c.cta.action} />
      <Manifesto {...c.manifesto} />
      <BehindLens {...c.lens} />
      <ServiceList label={c.services.label} items={c.services.items} />
      <ServiceStack items={c.services.items} />

      <Carousel label={c.stills.label} title={c.stills.title} lead={c.stills.lead}>
        {c.stills.items.map((p) => (
          <Slide key={p.src} ratio={p.ratio} title={p.title} specs={p.specs} time={p.time} note={p.note}>
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 40vw, 86vw" className="object-cover" />
          </Slide>
        ))}
      </Carousel>

      <Pipeline {...c.pipeline} />

      <Carousel label={c.reels.label} title={c.reels.title} lead={c.reels.lead}>
        {c.reels.items.map((v) => (
          <Slide key={v.src} ratio={v.ratio} title={v.title} specs={v.specs} note={v.note}>
            {/* `zoom` crops a watermark recorded into the clip's corner. */}
            <div className="absolute inset-0 origin-top-left" style={"zoom" in v && v.zoom ? { transform: `scale(${v.zoom})` } : undefined}>
              <LoopVideo src={v.src} label={v.label} />
            </div>
          </Slide>
        ))}
      </Carousel>

      <Formats {...c.formats} />
      <Craft {...c.craft} />
      <StudioFaq {...c.faq} />
      <StudioCta {...c.cta} />
    </div>
  );
}
