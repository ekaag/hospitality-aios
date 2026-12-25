import type { PhotoCredit } from "./credits";

/** The photos on a page, each with its author, source, and licence. */
export function PhotoCredits({ credits }: { credits: readonly PhotoCredit[] }) {
  return (
    <details className="credits">
      <summary>Photo credits</summary>
      <p>Photographs are illustrative.</p>
      <ul>
        {credits.map((credit) => (
          <li key={credit.source}>
            <a href={credit.source}>{credit.title}</a> by {credit.author}, <a href={credit.licenceUrl}>{credit.licence}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
