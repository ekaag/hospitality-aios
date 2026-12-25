import type { HotelLook } from "./hotels";

/**
 * Who took a photo, where it came from, and the licence it is used under. Creative Commons licences other than CC0
 * require this to be shown wherever the photo is.
 */
export interface PhotoCredit {
  title: string;
  author: string;
  source: string;
  licence: string;
  licenceUrl: string;
}

/** The hall behind each hotel's welcome (`hero.jpg` and `hero-mysore-grand.jpg`, in `theme.css`). */
export const heroCredits: Record<HotelLook, PhotoCredit> = {
  "venta-pillar": {
    title: "Pillared hall",
    author: "Joe Mabel",
    source: "https://commons.wikimedia.org/wiki/File:Bucharest_-_Athenee_Palace_Hilton_lobby_01.jpg",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0",
  },
  "mysore-grand": {
    title: "Durbar hall, Mysore Palace",
    author: "Jmadhu",
    source: "https://commons.wikimedia.org/wiki/File:MysorePalace-Mysore-Karnataka_JM17.jpg",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
};
