import { photos, type Photo } from "./photos";

interface Place {
  name: string;
  kind: string;
  description: string;
  photo: Photo;
  /** What to ask the concierge about it: hours, menus, and policies come from the hotel's records, never from this page. */
  question: string;
}

const places: readonly Place[] = [
  { name: "The Pool", kind: "Leisure level", description: "Eighteen metres of heated water, indoors, with loungers alongside.", photo: photos.pool, question: "What time does the pool close?" },
  { name: "Deluxe King", kind: "Rooms", description: "A king bed and a view across the city.", photo: photos.deluxeKing, question: "What time is check-out?" },
  { name: "Harbour Grill", kind: "Seafood and grill", description: "Grill classics by the river windows, just off the lobby.", photo: photos.harbourGrill, question: "When does Harbour Grill serve lunch?" },
  { name: "The Lobby Bar", kind: "Drinks and live music", description: "On the left of the lobby, past reception.", photo: photos.lobbyBar, question: "What's on in the lobby bar tonight?" },
  { name: "The Gym", kind: "Leisure level", description: "Cardio machines and free weights in the fitness studio.", photo: photos.gym, question: "When is the gym open?" },
  { name: "Saffron", kind: "Modern Indian", description: "Up the main staircase, with plenty for vegetarians and vegans.", photo: photos.saffron, question: "What vegetarian dishes does Saffron have?" },
];

const events: readonly { name: string; description: string; photo: Photo }[] = [
  { name: "Jazz night", description: "A live trio in the lobby bar.", photo: photos.jazzNight },
  { name: "Wine tasting", description: "Six English sparkling wines with our sommelier.", photo: photos.wineTasting },
  { name: "Morning yoga", description: "A gentle flow for all levels, mats provided.", photo: photos.yoga },
  { name: "Kids club", description: "Crafts and games for ages 5 to 11.", photo: photos.kidsClub },
];

export interface DiscoverProps {
  /** Asks the concierge a question; absent while the guest is signed out, when there is no one to ask. */
  onAsk?: ((question: string) => void) | undefined;
  ready?: boolean;
}

/**
 * The hotel in pictures: its places and what goes on there. It only introduces them; anything that can change is one
 * question to the concierge away.
 */
export function Discover({ onAsk, ready = true }: DiscoverProps) {
  return (
    <>
      <section aria-labelledby="places" className="discover">
        <h2 id="places">Around the hotel</h2>
        <ul className="places">
          {places.map((place) => (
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
          {events.map((event) => (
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
