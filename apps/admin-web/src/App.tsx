import { createApiClient, type ApiClient } from "@hospitalityos/api-client";
import { DevSignIn, useDevSession, type DevSession } from "@hospitalityos/dev-auth";
import { entraProvider, readSignInConfig, StaffSignIn } from "@hospitalityos/sign-in";
import { heroCredit, Masthead, PhotoCredits } from "@hospitalityos/theme";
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
      <Masthead area="Admin" user={session && { name: session.persona.displayName, role: session.persona.role }} onSignOut={signOutEverywhere} />
      {session ? (
        <main className="workspace">
          <Signed client={client} session={session} />
        </main>
      ) : (
        <>
          <main className="hero">
            <div>
              <h2>Behind the scenes</h2>
              <p>Everything the hotel tells its guests, and how its concierge answers them.</p>
            </div>
            <div className="panel">
              {provider ? <StaffSignIn provider={provider} roles={roles} onSignedIn={signIn} /> : <DevSignIn client={client} roles={roles} onSignedIn={signIn} />}
            </div>
          </main>
          <footer className="page-end">
            <PhotoCredits credits={[heroCredit]} />
          </footer>
        </>
      )}
    </>
  );
}

/**
 * The admin surface for the caller's property: the tenant's first, as Phase 1 runs one property per tenant.
 */
function Signed({ client, session }: { client: ApiClient; session: DevSession }) {
  const [propertyId, setPropertyId] = useState<string | undefined>();
  const [problem, setProblem] = useState<string | undefined>();

  useEffect(() => {
    let current = true;

    client.GET("/api/v1/properties").then(
      ({ data }) => {
        if (current) {
          setPropertyId(data?.[0]?.id);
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
    return <p role="alert">{problem}</p>;
  }

  return propertyId ? <Admin client={client} propertyId={propertyId} isAdmin={session.persona.role === "Admin"} /> : <p>Loading…</p>;
}
