import { useState } from "react";
import { hoursText, priceText, whenText } from "./guideText";
import { homeOf, type Place, type PlaceGroup } from "./homes";
import { PlaceDetail } from "./PlaceDetail";
import type { Guide, GuidePlace } from "./useGuide";

export interface DiscoverProps {
  hotel: string | undefined;
  /** The hotel's records, for a guest whose stay is open; absent while signed out or not yet read. */
  guide?: Guide | undefined;
  /** Asks the concierge a question; absent while the guest is signed out, when there is no one to ask. */
  onAsk?: ((question: string) => void) | undefined;
  ready?: boolean;
}

const groups: readonly { group: PlaceGroup; title: string }[] = [
  { group: "rooms", title: "Rooms and suites" },
  { group: "dining", title: "Restaurants and bars" },
  { group: "leisure", title: "Around the hotel" },
];

/**
 * The hotel in pictures: its rooms, tables, amenities, and what goes on there, each place opening in full. What can
 * change (hours, menus, rules, dates) is shown only from the hotel's records. Shows nothing for a hotel without a home
 * page.
 */
export function Discover({ hotel, guide, onAsk, ready = true }: DiscoverProps) {
  const [open, setOpen] = useState<Place | undefined>();
  const home = homeOf(hotel);

  if (!home) {
    return null;
  }

  const recordOf = (place: Place): GuidePlace | undefined => guide?.places.find((each) => each.name === place.record);
  const ask =
    onAsk &&
    ((question: string) => {
      setOpen(undefined);
      onAsk(question);
    });

  return (
    <>
      {groups.map(({ group, title }) => (
        <section key={group} aria-labelledby={group} className="discover">
          <h2 id={group}>{title}</h2>
          <ul className="places">
            {home.places
              .filter((place) => place.group === group)
              .map((place) => (
                <PlaceCard key={place.name} place={place} record={recordOf(place)} onOpen={() => setOpen(place)} />
              ))}
          </ul>
        </section>
      ))}
      <section aria-labelledby="events" className="events">
        <div className="events-intro">
          <h2 id="events">Evenings, mornings, and in between</h2>
          {ask && (
            <button type="button" disabled={!ready} onClick={() => ask("What events are on tonight?")}>
              What events are on tonight?
            </button>
          )}
        </div>
        <ul>
          {home.events.map((event) => {
            const record = guide?.events.find((each) => each.title === event.name);

            return (
              <li key={event.name}>
                <img src={event.photo.src} alt={event.photo.alt} loading="lazy" style={{ objectPosition: event.photo.focus }} />
                <h3>{event.name}</h3>
                {guide && record && <p className="when">{whenText(record, guide.localNow)}</p>}
                <p>{record?.description ?? event.description}</p>
                {record && <p className="terms">{[record.location, record.price ? `${priceText(record.price)} a person` : undefined].filter(Boolean).join(" · ")}</p>}
              </li>
            );
          })}
        </ul>
      </section>
      {open && (
        <PlaceDetail key={open.name} place={open} record={recordOf(open)} signedIn={onAsk !== undefined} onAsk={ask} ready={ready} onClose={() => setOpen(undefined)} />
      )}
    </>
  );
}

function PlaceCard({ place, record, onOpen }: { place: Place; record: GuidePlace | undefined; onOpen: () => void }) {
  const photo = place.photos[0];

  return (
    <li>
      <img src={photo.src} alt={photo.alt} loading="lazy" style={{ objectPosition: photo.focus }} />
      <div>
        <h3>
          <button type="button" aria-haspopup="dialog" onClick={onOpen}>
            {place.name}
          </button>
        </h3>
        <p className="kind">{place.kind}</p>
        <p>{place.description}</p>
        {record?.hoursToday && (
          <p className="today">
            {hoursText(record.hoursToday)}
            {record.hoursToday.isOpenNow && <span className="open">Open now</span>}
          </p>
        )}
      </div>
    </li>
  );
}
