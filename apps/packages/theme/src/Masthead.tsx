export interface MastheadProps {
  /** The hotel, or the group of hotels, whose app it is. */
  name: string;
  /** Which of the hotel's apps this is, e.g. "Staff". */
  area: string;
  user?: { name: string; role: string } | undefined;
  onSignOut: () => void;
}

/**
 * The top of every app: the hotel's mark and name, which app it is, and who is signed in.
 */
export function Masthead({ name, area, user, onSignOut }: MastheadProps) {
  return (
    <header className="masthead">
      <h1>
        <Mark />
        <span className="masthead-name">{name}</span> <span className="masthead-area">{area}</span>
      </h1>
      {user && (
        <p className="masthead-user">
          <span>
            {user.name} ({user.role})
          </span>{" "}
          <button type="button" onClick={onSignOut}>
            Sign out
          </button>
        </p>
      )}
    </header>
  );
}

/** A fluted pillar. */
function Mark() {
  return (
    <svg className="mark" viewBox="0 0 24 32" width="24" height="32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M2 2h20M4 5.5h16M6 5.5v21M18 5.5v21M10 8v16M14 8v16M4 26.5h16M2 30h20" />
    </svg>
  );
}
