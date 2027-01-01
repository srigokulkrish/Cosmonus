/**
 * What someone can write to us about. `?topic=<value>` on /contact pre-selects one (e.g. /contact?topic=careers). `ask` is
 * what would help us answer well, shown above the message.
 */
export const topics = [
  { value: "project", label: "A technology project", ask: "What are you trying to build or fix, and who is it for? Rough ideas are fine." },
  { value: "studio", label: "A Studio project", ask: "What do you sell, what do you need made, and where will people see it?" },
  { value: "support", label: "StayOnMap or Happenous", ask: "Which product is it about, and what happened? Include the city and your phone if something went wrong." },
  { value: "partnership", label: "A partnership", ask: "Who are you, and what could we do together?" },
  { value: "careers", label: "Joining the team", ask: "What would you want to build here? Link to something you have made." },
  { value: "press", label: "Press", ask: "What are you writing about, and when do you need an answer?" },
  { value: "general", label: "Something else", ask: "Tell us the thing you keep coming back to." },
] as const;

export type Topic = (typeof topics)[number]["value"];

export function toTopic(value: string | null | undefined): Topic {
  return topics.find((t) => t.value === value)?.value ?? "general";
}
