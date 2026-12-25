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

/** The pillared hall behind every app's welcome (`hero.jpg`, in `theme.css`). */
export const heroCredit: PhotoCredit = {
  title: "Pillared hall",
  author: "Joe Mabel",
  source: "https://commons.wikimedia.org/wiki/File:Bucharest_-_Athenee_Palace_Hilton_lobby_01.jpg",
  licence: "CC BY 3.0",
  licenceUrl: "https://creativecommons.org/licenses/by/3.0",
};
