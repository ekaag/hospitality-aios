import { heroCredits, lookOf, PhotoCredits } from "@hospitalityos/theme";
import { homeOf } from "./homes";

/** The foot of the page: the credit of every photo the hotel's pages show, the hall behind the welcome included. */
export function HomeCredits({ hotel }: { hotel: string | undefined }) {
  const home = homeOf(hotel);
  const shown = home ? [...home.places.flatMap((place) => place.photos), ...home.events.map((event) => event.photo)] : [];

  return (
    <footer className="page-end">
      <PhotoCredits credits={[...new Set([heroCredits[lookOf(hotel)], ...shown])]} />
    </footer>
  );
}
