import { homeOf } from "./homes";

export interface DiscoverProps {
  hotel: string | undefined;
  /** Asks the concierge a question; absent while the guest is signed out, when there is no one to ask. */
  onAsk?: ((question: string) => void) | undefined;
  ready?: boolean;
}

/**
 * The hotel in pictures: its places and what goes on there. It only introduces them; anything that can change is one
 * question to the concierge away. Shows nothing for a hotel without a home page.
 */
export function Discover({ hotel, onAsk, ready = true }: DiscoverProps) {
  const home = homeOf(hotel);

  if (!home) {
    return null;
  }

  return (
    <>
      <section aria-labelledby="places" className="discover">
        <h2 id="places">Around the hotel</h2>
        <ul className="places">
          {home.places.map((place) => (
            <li key={place.name}>
              <img src={place.photo.src} alt={place.photo.alt} loading="lazy" style={{ objectPosition: place.photo.focus }} />
              <div>
                <h3>{place.name}</h3>
                <p className="kind">{place.kind}</p>
                <p>{place.description}</p>
                {onAsk && (
                  <button type="button" disabled={!ready} onClick={() => onAsk(place.question)}>
                    {place.question}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="events" className="events">
        <div className="events-intro">
          <h2 id="events">Evenings, mornings, and in between</h2>
          {onAsk && (
            <button type="button" disabled={!ready} onClick={() => onAsk("What events are on tonight?")}>
              What events are on tonight?
            </button>
          )}
        </div>
        <ul>
          {home.events.map((event) => (
            <li key={event.name}>
              <img src={event.photo.src} alt={event.photo.alt} loading="lazy" style={{ objectPosition: event.photo.focus }} />
              <h3>{event.name}</h3>
              <p>{event.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
