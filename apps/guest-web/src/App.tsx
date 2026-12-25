import { createApiClient, type ApiClient } from "@hospitalityos/api-client";
import { clearSession, DevSignIn, useDevSession, type DevSession } from "@hospitalityos/dev-auth";
import { Masthead, PhotoCredits } from "@hospitalityos/theme";
import { useCallback, useMemo, useState, type ReactNode } from "react";
import { Discover } from "./home/Discover";
import { credits } from "./home/photos";
import { forgetLink, loadLink, saveLink, takeLinkFromAddress } from "./link/guestLink";
import { LinkSignIn } from "./link/LinkSignIn";
import { Stay } from "./stay/Stay";

const app = "guest-web";
const roles = ["Guest"] as const;

/**
 * The guest's chat with the hotel and the status of their requests (J3). The stay opens from its check-in link (K4c),
 * which this device keeps until the link stops working, so an expired token is renewed without the guest noticing.
 * Without a link it asks for one; local development builds also offer the dev personas.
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
  const ended = useCallback(() => {
    forgetLink();
    setLink(undefined);
  }, []);

  return (
    <>
      <Masthead area="Guest" user={session && !link ? { name: session.persona.displayName, role: session.persona.role } : undefined} onSignOut={signOut} />
      <main>
        {session ? (
          <Stay client={client} token={session.token} persona={session.persona.id} />
        ) : (
          <Welcome>
            {link ? <LinkSignIn client={client} code={link} onSignedIn={signIn} onEnded={ended} /> : <SignedOut client={client} onSignedIn={signIn} />}
          </Welcome>
        )}
      </main>
      <footer className="page-end">
        <PhotoCredits credits={credits} />
      </footer>
    </>
  );
}

/** The hotel's home page: the pillared hall, the way into the stay, and what there is to enjoy. */
function Welcome({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="hero">
        <div>
          <h2>Welcome to Venta Pillar</h2>
          <p>A riverside hotel on the Strand, with a concierge who answers day and night.</p>
        </div>
        <div className="panel">{children}</div>
      </div>
      <Discover />
    </>
  );
}

function SignedOut({ client, onSignedIn }: { client: ApiClient; onSignedIn: (session: DevSession) => void }) {
  return (
    <section aria-label="Open your stay">
      <h2>Open your stay</h2>
      <p>Scan the QR code from the front desk, or open the link they gave you, to chat with the hotel.</p>
      {import.meta.env.DEV && <DevSignIn client={client} roles={roles} onSignedIn={onSignedIn} />}
    </section>
  );
}
