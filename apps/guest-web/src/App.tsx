import { createApiClient, type ApiClient, type Schema } from "@hospitalityos/api-client";
import { clearSession, DevSignIn, hotelsOf, issueSession, useDevPersonas, useDevSession, type DevSession } from "@hospitalityos/dev-auth";
import { Hero, HotelPicker, lookOf, Masthead, useChosenHotel, useHotelLook } from "@hospitalityos/theme";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Discover } from "./home/Discover";
import { HomeCredits } from "./home/HomeCredits";
import { homeOf } from "./home/homes";
import { forgetLink, loadLink, saveLink, takeLinkFromAddress } from "./link/guestLink";
import { LinkSignIn } from "./link/LinkSignIn";
import { Stay } from "./stay/Stay";

const app = "guest-web";
const roles = ["Guest"] as const;

/** Whose home page is shown until a hotel is chosen, as in builds that sign in for real. */
const house = "Venta Pillar";

type GuestStay = Schema<"GuestStayResponse">;

/**
 * The guest's chat with the hotel and the status of their requests (J3). The stay opens from its check-in link (K4c),
 * which this device keeps until the link stops working, so an expired token is renewed without the guest noticing.
 * Without a link it asks for one; local development builds also offer the dev personas, a guest at each reference
 * hotel, and a Hotel picker that switches between them. The whole app follows the stay's hotel: its name and its look.
 */
export function App() {
  // Read first: a newly opened link replaces whatever session the device had.
  const [link, setLink] = useState<string | undefined>(() => {
    const fromAddress = takeLinkFromAddress();

    if (fromAddress) {
      saveLink(fromAddress);
      clearSession(app);
    }

    return fromAddress ?? loadLink();
  });
  const { session, signIn, signOut } = useDevSession(app);
  const client = useMemo(() => createApiClient({ token: () => session?.token, onUnauthorized: signOut }), [session, signOut]);
  const [hotel, setHotel] = useState<string | undefined>();
  const ended = useCallback(() => {
    forgetLink();
    setLink(undefined);
  }, []);

  useEffect(() => {
    document.title = `${hotel ?? house} · Guest`;
  }, [hotel]);

  return (
    <>
      <Masthead
        name={hotel ?? house}
        area="Guest"
        user={session && !link ? { name: session.persona.displayName, role: session.persona.role } : undefined}
        onSignOut={signOut}
      />
      <main>
        {session ? (
          <SignedIn client={client} session={session} canSwitch={import.meta.env.DEV && !link} onSignedIn={signIn} onHotel={setHotel} />
        ) : link ? (
          <Hero title="Welcome" panel={<LinkSignIn client={client} code={link} onSignedIn={signIn} onEnded={ended} />}>
            Your concierge is here day and night.
          </Hero>
        ) : (
          <SignedOut client={client} onSignedIn={signIn} onHotel={setHotel} />
        )}
      </main>
      <HomeCredits hotel={hotel} />
    </>
  );
}

/**
 * The stay, dressed in its hotel's look; in local builds, with a picker that switches to another hotel's guest.
 */
function SignedIn({
  client,
  session,
  canSwitch,
  onSignedIn,
  onHotel,
}: {
  client: ApiClient;
  session: DevSession;
  canSwitch: boolean;
  onSignedIn: (session: DevSession) => void;
  onHotel: (name: string | undefined) => void;
}) {
  const [stay, setStay] = useState<GuestStay | undefined>();
  useHotelLook(lookOf(stay?.propertyName));

  useEffect(() => {
    let current = true;

    void client.GET("/api/v1/stay").then(({ data }) => {
      if (current) {
        setStay(data);
      }
    });

    return () => {
      current = false;
    };
  }, [client]);

  useEffect(() => onHotel(stay?.propertyName), [stay, onHotel]);

  return (
    <Stay
      key={session.persona.id}
      client={client}
      token={session.token}
      persona={session.persona.id}
      hotel={stay?.propertyName}
      room={stay?.unitNumber ?? undefined}
      aside={canSwitch && stay ? <SwitchGuest client={client} current={stay.propertyId} onSignedIn={onSignedIn} /> : undefined}
    />
  );
}

/**
 * Local builds: picking another hotel signs in as its guest, so the chat, requests, and look are that hotel's.
 */
function SwitchGuest({ client, current, onSignedIn }: { client: ApiClient; current: string; onSignedIn: (session: DevSession) => void }) {
  const { personas } = useDevPersonas(client, roles);
  const hotels = hotelsOf(personas);
  const [, choose] = useChosenHotel(app, hotels);

  if (hotels.length < 2) {
    return null;
  }

  async function switchTo(id: string) {
    choose(id);
    const guest = personas?.find((persona) => persona.propertyId === id);
    const session = guest && (await issueSession(client, guest));

    if (session) {
      onSignedIn(session);
    }
  }

  return <HotelPicker hotels={hotels} value={current} onChange={(id) => void switchTo(id)} />;
}

function SignedOut({ client, onSignedIn, onHotel }: { client: ApiClient; onSignedIn: (session: DevSession) => void; onHotel: (name: string | undefined) => void }) {
  const { personas } = useDevPersonas(client, roles, import.meta.env.DEV);
  const hotels = hotelsOf(personas);
  const [chosen, choose] = useChosenHotel(app, hotels);
  const name = hotels.find((hotel) => hotel.id === chosen)?.name ?? house;
  useHotelLook(lookOf(name));

  useEffect(() => onHotel(name), [name, onHotel]);

  return (
    <>
      <Hero
        title={`Welcome to ${name}`}
        aside={chosen && hotels.length > 1 ? <HotelPicker hotels={hotels} value={chosen} onChange={choose} /> : undefined}
        panel={
          <section aria-label="Open your stay">
            <h2>Open your stay</h2>
            <p>Scan the QR code from the front desk, or open the link they gave you, to chat with the hotel.</p>
            {import.meta.env.DEV && <DevSignIn client={client} roles={roles} hotel={chosen} onSignedIn={onSignedIn} />}
          </section>
        }
      >
        {homeOf(name)?.introduction ?? "Your concierge is here day and night."}
      </Hero>
      <Discover hotel={name} />
    </>
  );
}
