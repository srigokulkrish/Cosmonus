import { PageTitle } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageTitle title="There is nothing at this address." lead="The page may have moved when we rebuilt the site. The menu above leads to everything we have.">
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </PageTitle>
  );
}
