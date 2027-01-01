import { DrawnMap, StayScorePanel, Sx } from "./StayOnMap";

/** An owner describing a home in their own words, and the question a careful listing tool would ask back. */
const OwnerMessage = () => (
  <div className="panel">
    <div className="thread">
      <p className="msg me">2 BHK near the metro, 18k a month, free from the 1st.</p>
      <p className="msg them">Is it furnished, and which floor?</p>
    </div>
  </div>
);

/** A drawing for each research question on the StayOnMap page, in place of a photograph. */
export function ResearchArt({ slug }: { slug: string }) {
  const art = slug === "listing-from-a-message" ? <OwnerMessage /> : slug.includes("score") ? <StayScorePanel compact /> : null;
  return (
    <div aria-hidden="true" className="relative h-[300px] overflow-hidden rounded-[4px] bg-stayonmap">
      {art ? (
        <Sx className="flex h-full items-center justify-center p-5">{art}</Sx>
      ) : (
        <Sx className="h-full [&_.sx-map]:!h-full">
          <DrawnMap pins={[{ x: 34, y: 38, type: "apartment", label: "Written address" }, { x: 66, y: 66, type: "house", label: "Pin" }]} clusters={[]} />
        </Sx>
      )}
    </div>
  );
}
