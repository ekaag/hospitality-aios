import type { ApiClient, Schema } from "@hospitalityos/api-client";
import { useEffect, useState } from "react";

export type Guide = Schema<"GuestGuideResponse">;
export type GuidePlace = Schema<"GuidePlace">;

const refreshEvery = 5 * 60_000;

/**
 * The hotel's records of its places and events, for the guest's stay: read again every few minutes, so "open now" stays
 * true on a page left open. Undefined until read, or when it cannot be: the page then shows only its introductions.
 */
export function useGuide(client: ApiClient): Guide | undefined {
  const [guide, setGuide] = useState<Guide | undefined>();

  useEffect(() => {
    let current = true;

    async function read() {
      const found = await client.GET("/api/v1/stay/guide").catch(() => undefined);

      if (current && found?.data) {
        setGuide(found.data);
      }
    }

    void read();
    const timer = setInterval(() => void read(), refreshEvery);

    return () => {
      current = false;
      clearInterval(timer);
    };
  }, [client]);

  return guide;
}
