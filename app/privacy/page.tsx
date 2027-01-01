import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { CookieChoice } from "@/components/site/Analytics";
import { GA_ID } from "@/lib/analytics";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How the Cosmonus website handles information: no advertising trackers, what happens to what you write in the contact form, and how the voice assistant works.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

const email = site.contactEmail;

const sections: LegalSection[] = [
  {
    title: "What this site collects",
    body: (
      <>
        <p>This website does not ask you to create an account and does not use advertising trackers.</p>
        <p>
          The <Link href="/contact">contact form</Link> sends us your name, email address and message, and
          anything else you choose to give: what you need and when, a budget, a link, your company or a phone number. It reaches our inbox through Resend, an email delivery service, which processes it
          for us and may keep a record of the delivery. This website keeps no copy of its own. To prevent abuse, our server counts
          messages by IP address in memory for up to a day, and writes none of them down.
        </p>
      </>
    ),
  },
  {
    title: "The voice assistant",
    body: (
      <>
        <p>
          You can talk or type to an AI assistant on this site. It uses your microphone only after you start it and your
          browser has asked your permission, and it closes the microphone when the conversation ends.
        </p>
        <p>
          Your browser turns your speech into text where it can. Some browsers, including Chrome, send the audio to their own
          speech service to do this. If your browser cannot, or returns no words, a short recording of what you said (20 seconds
          at most) goes through our server to Google&apos;s Gemini API instead. This can happen on phones as well as computers. We do
          not keep the recording.
        </p>
        <p>
          The text of the conversation goes through our server to Google&apos;s Gemini API, which writes the reply, and the reply is sent back to
          Gemini to be read aloud. If that voice is unavailable, your device&apos;s own voice is used. Google may use
          these conversations, including recordings, to improve its products, and people at Google may review them. Please do not share private or confidential
          details with the assistant.
        </p>
        <p>
          We do not store conversations. Each message is sent with the recent part of the conversation, so the
          assistant can follow it. The transcript itself stays in your browser tab and disappears when you close or reload it. To
          prevent abuse, our server counts requests by IP address in memory for up to a day, and writes none of them down.
        </p>
      </>
    ),
  },
  {
    id: "analytics",
    title: "Cookies and analytics",
    body: (
      <>
        {GA_ID ? (
          <>
            <p>
              If you allow it, we use Google Analytics to learn which pages people read and how they found us. Nothing from Google
              Analytics loads, and none of its cookies are set, until you choose Allow. The site works the same if you decline.
            </p>
            <p>
              With your permission, Google receives the pages you open, the site or search that sent you, your approximate location, and your
              device and browser type. It also counts actions such as scrolling, pressing a link, starting a form, and sending the contact form,
              with the kind of help asked for. We never send it your name, email address, phone number or
              message. Advertising features are switched off.
            </p>
            <p>
              The cookies are called _ga and _ga_ followed by an identifier, and last up to two years. Google explains{" "}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how it uses this information</a>.
              Your browser remembers your answer. To change it, and remove the cookies, press{" "}
              <CookieChoice className="text-fg underline underline-offset-4" />.
            </p>
            <p>We do not use advertising cookies.</p>
          </>
        ) : (
          <p>We do not set cookies for advertising or analytics, and we do not build profiles of visitors.</p>
        )}
        <p>If you switch this site between dark and light, your browser remembers that. It is not sent to us.</p>
        <p>
          Like any website, this one is served by a hosting provider, which may keep short-lived technical logs (such as IP
          address, browser type and the page requested) to deliver pages, keep the service secure and fix faults. We do not
          use those logs to identify or follow you.
        </p>
      </>
    ),
  },
  {
    title: "Messages you send us",
    body: (
      <p>
        If you write to us, we receive what you choose to include — usually your name, email address and message, and a phone number if you gave one. We use it to
        reply and to continue the conversation, and nothing else. Ask us to delete it at any time.
      </p>
    ),
  },
  {
    title: "Our products",
    body: (
      <p>
        Cosmonus products, such as StayOnMap and Happenous, have their own privacy policies. Those policies, not this one, apply
        when you use them.
      </p>
    ),
  },
  {
    title: "Questions and requests",
    body: (
      <p>
        To ask what we hold about you, or to have it corrected or deleted, write to <a href={`mailto:${email}`}>{email}</a>.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    body: (
      <p>
        If the way this site handles information changes, we will update this page and the date at the top of it. We will not
        start collecting more without saying so here first.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      lead="Here is exactly what this site collects, what it does not, and what it asks you about first."
      updated="1 January 2027"
      sections={sections}
    />
  );
}
