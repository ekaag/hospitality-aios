import { heroCredit, type PhotoCredit } from "@hospitalityos/theme";
import deluxeKing from "./photos/deluxe-king.jpg";
import gym from "./photos/gym.jpg";
import harbourGrill from "./photos/harbour-grill.jpg";
import jazzNight from "./photos/jazz-night.jpg";
import kidsClub from "./photos/kids-club.jpg";
import lobbyBar from "./photos/lobby-bar.jpg";
import pool from "./photos/pool.jpg";
import saffron from "./photos/saffron.jpg";
import wineTasting from "./photos/wine-tasting.jpg";
import yoga from "./photos/yoga.jpg";

export interface Photo extends PhotoCredit {
  src: string;
  alt: string;
  /** What to keep in view when the photo is cropped (CSS `object-position`); its centre otherwise. */
  focus?: string;
}

const commons = "https://commons.wikimedia.org/wiki/File:";
const stocksnap = "https://stocksnap.io/photo/";
const cc0 = { licence: "CC0 1.0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };

/**
 * The home page's photos, each with its credit. To use the hotel's own photography, replace the file and its entry.
 */
export const photos = {
  pool: {
    src: pool,
    alt: "A still indoor pool beneath a timbered roof",
    title: "Indoor pool",
    author: "Basile Morin",
    source: `${commons}Indoor_pool_of_spa_with_open_door_at_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  gym: { src: gym, alt: "A bright gym with exercise bikes and free weights", title: "Gym interior", author: "Humphrey Muleba", source: `${stocksnap}gym-interior-LNCLN1NE6K`, ...cc0 },
  saffron: {
    src: saffron,
    alt: "Spiced chickpeas in a pan",
    title: "Chana masala (cropped)",
    author: "Johan Bichel Lindegaard",
    source: `${commons}Chana_masala_(5727362126).jpg`,
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  harbourGrill: { src: harbourGrill, alt: "Scallops searing in a pan", title: "Scallops", author: "Tim Sullivan", source: `${stocksnap}scallops-seafood-DBCBPQBRVV`, ...cc0 },
  lobbyBar: { src: lobbyBar, alt: "A mint cocktail on a bar at night", title: "Mojito", author: "Dave Meier", source: `${stocksnap}mojito-cocktail-4178415E1A`, ...cc0 },
  deluxeKing: { src: deluxeKing, alt: "A lamplit bedroom with a wide bed and tall windows", title: "Hotel bed", author: "Travel Adventures", source: `${stocksnap}hotel-bed-XVTMPEYKEE`, ...cc0 },
  jazzNight: { src: jazzNight, alt: "Saxophones under stage lights", title: "Band", author: "Jens Thekkeveettil", source: `${stocksnap}band-music-RJWNF1GVHZ`, ...cc0 },
  wineTasting: {
    src: wineTasting,
    alt: "Bubbles rising in a glass of sparkling wine",
    focus: "82% 50%",
    title: "All those bubbles",
    author: "Susanne Nilsson",
    source: `${commons}All_those_bubbles_(37038366944).jpg`,
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0",
  },
  yoga: {
    src: yoga,
    alt: "Hands resting on a yoga mat",
    title: "Yoga mat",
    author: "Nenad Stojkovic",
    source: `${commons}Closeup_of_the_woman_on_a_yoga_mat_stretching_her_hips._(50398220748).jpg`,
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  kidsClub: {
    src: kidsClub,
    alt: "A child in a smock painting with bright colours",
    title: "Finger painting",
    author: "Nevit",
    source: `${commons}Finger_painting_01553.JPG`,
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
} satisfies Record<string, Photo>;

export const credits: readonly PhotoCredit[] = [heroCredit, ...Object.values(photos)];
