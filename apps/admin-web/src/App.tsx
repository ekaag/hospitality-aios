import { createApiClient, type ApiClient } from "@hospitalityos/api-client";
import { DevSignIn, hotelsOf, useDevPersonas, useDevSession, type DevSession } from "@hospitalityos/dev-auth";
import { entraProvider, readSignInConfig, StaffSignIn } from "@hospitalityos/sign-in";
import { Hero, heroCredits, HotelPicker, lookOf, Masthead, PhotoCredits, useChosenHotel, useHotelLook } from "@hospitalityos/theme";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Admin } from "./admin/Admin";

const roles = ["Admin", "Manager"] as const;

// Staff sign in through Entra External ID when the build names it (VITE_SIGNIN_*), otherwise as the dev personas.
const signInConfig = readSignInConfig(import.meta.env);
const provider = signInConfig && entraProvider(signInConfig);

/**
 * Property configuration and the AI trace viewer (J4). Signed out, it signs in through the identity provider,
 * or offers the dev personas for its roles locally.
 */
export function App() {
  const { session, signIn, signOut } = useDevSession("admin-web");
  // A refused token signs out here only, so the provider's sign-in picks up again silently.
  const client = useMemo(() => createApiClient({ token: () => session?.token, onUnauthorized: signOut }), [session, signOut]);
  const signOutEverywhere = useCallback(() => {
    signOut();
    void provider?.signOut();
  }, [signOut]);

  return (
    <>
      <Masthead name="Venta Pillar Hotels" area="Admin" user={session && { name: session.persona.displayName, role: session.persona.role }} onSignOut={signOutEverywhere} />
      {session ? <Signed client={client} session={session} /> : <SignInWelcome client={client} onSignedIn={signIn} />}
    </>
  );
}

/**
 * Before signing in: the chosen hotel's picture and a picker to choose another; locally, the people of that hotel and
 * those who work across hotels (administrators and managers work across them all).
 */
function SignInWelcome({ client, onSignedIn }: { client: ApiClient; onSignedIn: (session: DevSession) => void }) {
  const { personas } = useDevPersonas(client, roles, !provider);
  const hotels = hotelsOf(personas);
  const [chosen, choose] = useChosenHotel("admin-web", hotels);
  const name = hotels.find((hotel) => hotel.id === chosen)?.name;
  const look = lookOf(name);
  useHotelLook(look);

  return (
    <>
      <main>
        <Hero
          title={name ?? "Behind the scenes"}
          aside={chosen && hotels.length > 1 ? <HotelPicker hotels={hotels} value={chosen} onChange={choose} /> : undefined}
          panel={provider ? <StaffSignIn provider={provider} roles={roles} onSignedIn={onSignedIn} /> : <DevSignIn client={client} roles={roles} hotel={chosen} onSignedIn={onSignedIn} />}
        >
          Everything the hotel tells its guests, and how its concierge answers them.
        </Hero>
      </main>
      <footer className="page-end">
        <PhotoCredits credits={[heroCredits[look]]} />
      </footer>
    </>
  );
}

/**
 * The admin surface for one of the tenant's hotels, chosen from the banner (the one last chosen here, else the first by
 * name); the page takes on that hotel's look.
 */
function Signed({ client, session }: { client: ApiClient; session: DevSession }) {
  const [hotels, setHotels] = useState<{ id: string; name: string }[] | undefined>();
  const [problem, setProblem] = useState<string | undefined>();
  const [propertyId, choose] = useChosenHotel("admin-web", hotels);
  const hotel = hotels?.find((each) => each.id === propertyId);
  const look = lookOf(hotel?.name);
  useHotelLook(look);

  useEffect(() => {
    let current = true;

    client.GET("/api/v1/properties").then(
      ({ data }) => {
        if (current) {
          setHotels(data?.map((property) => ({ id: property.id, name: property.name })));
          setProblem(data?.[0] ? undefined : "There is no property to show.");
        }
      },
      () => {
        if (current) {
          setProblem("The API is not reachable.");
        }
      },
    );

    return () => {
      current = false;
    };
  }, [client]);

  if (problem) {
    return (
      <main className="workspace">
        <p role="alert">{problem}</p>
      </main>
    );
  }

  return propertyId && hotel ? (
    <>
      <Hero
        title={hotel.name}
        compact
        aside={hotels && hotels.length > 1 ? <HotelPicker hotels={hotels} value={propertyId} onChange={choose} /> : undefined}
      >
        Configure the hotel, and see what the AI did and why.
      </Hero>
      <main className="workspace">
        <Admin key={propertyId} client={client} propertyId={propertyId} isAdmin={session.persona.role === "Admin"} />
      </main>
      <footer className="page-end">
        <PhotoCredits credits={[heroCredits[look]]} />
      </footer>
    </>
  ) : (
    <main className="workspace">
      <p>Loading…</p>
    </main>
  );
}
