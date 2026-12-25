import { heroCredits, lookOf, PhotoCredits } from "@hospitalityos/theme";
import { homeOf } from "./homes";

/** The foot of the page: the credit of every photo the hotel's pages show, the hall behind the welcome included. */
export function HomeCredits({ hotel }: { hotel: string | undefined }) {
  const home = homeOf(hotel);
  const shown = home ? [...home.places, ...home.events].map((each) => each.photo) : [];

  return (
    <footer className="page-end">
      <PhotoCredits credits={[heroCredits[lookOf(hotel)], ...shown]} />
    </footer>
  );
}
