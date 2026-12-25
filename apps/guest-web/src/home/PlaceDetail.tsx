import { useEffect, useRef, useState } from "react";
import { dietaryText, hoursText, priceText } from "./guideText";
import type { Place } from "./homes";
import type { GuidePlace } from "./useGuide";

export interface PlaceDetailProps {
  place: Place;
  /** The hotel's record of the place, for a guest whose stay is open; hours, menus, and rules come only from it. */
  record?: GuidePlace | undefined;
  signedIn: boolean;
  onAsk?: ((question: string) => void) | undefined;
  ready: boolean;
  onClose: () => void;
}

/**
 * One place in full: its photos, what it is like, and from the hotel's records when it is open today, how to find it,
 * its menus, and its rules.
 */
export function PlaceDetail({ place, record, signedIn, onAsk, ready, onClose }: PlaceDetailProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(0);
  const photo = place.photos[shown] ?? place.photos[0];

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();

    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="place-detail"
      aria-labelledby="place-name"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // The dialog itself is only hit outside its content: on the backdrop.
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <article>
        <button type="button" className="close" onClick={onClose}>
          Close
        </button>
        <figure>
          <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.focus }} />
          {place.photos.length > 1 && (
            <ul aria-label="Photos">
              {place.photos.map((each, index) => (
                <li key={each.src}>
                  <button type="button" aria-pressed={index === shown} aria-label={`Show photo ${String(index + 1)}: ${each.alt}`} onClick={() => setShown(index)}>
                    <img src={each.src} alt="" style={{ objectPosition: each.focus }} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </figure>
        <div className="place-body">
          <header>
            <p className="kind">{place.kind}</p>
            <h2 id="place-name">{place.name}</h2>
          </header>
          <div className="story">
            <p>{place.story}</p>
            <ul>
              {place.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            {onAsk && (
              <button type="submit" disabled={!ready} onClick={() => onAsk(place.question)}>
                {place.question}
              </button>
            )}
          </div>
          <aside aria-label="Today">
            {record ? <Facts record={record} /> : place.record && !signedIn && <p>Open your stay to see today&apos;s hours{place.serves ? " and menus" : ""}.</p>}
          </aside>
          {record && record.menus.length > 0 && <Menus record={record} />}
        </div>
      </article>
    </dialog>
  );
}

function Facts({ record }: { record: GuidePlace }) {
  return (
    <dl>
      {record.hoursToday && (
        <div>
          <dt>Today</dt>
          <dd>
            {hoursText(record.hoursToday)}
            {record.hoursToday.note && <small>{record.hoursToday.note}</small>}
            <small className={record.hoursToday.isOpenNow ? "open" : undefined}>{record.hoursToday.isOpenNow ? "Open now" : "Closed now"}</small>
          </dd>
        </div>
      )}
      {record.location && (
        <div>
          <dt>Where</dt>
          <dd>
            {record.location}
            {record.directions && <small>{record.directions}</small>}
          </dd>
        </div>
      )}
      {record.description && (
        <div>
          <dt>What to expect</dt>
          <dd>{record.description}</dd>
        </div>
      )}
      {record.policies.map((policy) => (
        <div key={policy.title}>
          <dt>{policy.title}</dt>
          <dd>{policy.content}</dd>
        </div>
      ))}
    </dl>
  );
}

function Menus({ record }: { record: GuidePlace }) {
  return (
    <div className="menus">
      {record.menus.map((menu) => (
        <section key={menu.id} aria-labelledby={`menu-${menu.id}`}>
          <h3 id={`menu-${menu.id}`}>{menu.name}</h3>
          {menu.description && <p>{menu.description}</p>}
          {categoriesOf(menu.dishes).map(([category, dishes]) => (
            <div key={category}>
              {category !== menu.name && category && <h4>{category}</h4>}
              <ul>
                {dishes.map((dish) => (
                  <li key={dish.id}>
                    <strong>{dish.name}</strong>
                    {dish.price && <span className="price">{priceText(dish.price)}</span>}
                    {dish.description && <span>{dish.description}</span>}
                    {dish.dietary.length > 0 && <small>{dietaryText(dish.dietary)}</small>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

type Dish = GuidePlace["menus"][number]["dishes"][number];

/** The usual order of a meal; categories a hotel names otherwise come first, in menu order. */
const courses = ["Starters", "Mains", "Sides", "Desserts", "Drinks"];

function categoriesOf(dishes: readonly Dish[]): [string, Dish[]][] {
  const groups = new Map<string, Dish[]>();

  for (const dish of dishes) {
    const category = dish.category ?? "";
    groups.set(category, [...(groups.get(category) ?? []), dish]);
  }

  return [...groups].sort(([a], [b]) => courses.indexOf(a) - courses.indexOf(b));
}
