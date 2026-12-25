import type { PhotoCredit } from "@hospitalityos/theme";
import ambari from "./photos/ambari.jpg";
import ayurvedaSpa from "./photos/ayurveda-spa.jpg";
import chamundiHill from "./photos/chamundi-hill.jpg";
import chamundiTerrace from "./photos/chamundi-terrace.jpg";
import courtyardPool from "./photos/courtyard-pool.jpg";
import deluxeKing from "./photos/deluxe-king.jpg";
import gym from "./photos/gym.jpg";
import harbourGrill from "./photos/harbour-grill.jpg";
import jazzNight from "./photos/jazz-night.jpg";
import kidsClub from "./photos/kids-club.jpg";
import lobbyBar from "./photos/lobby-bar.jpg";
import palaceGardens from "./photos/palace-gardens.jpg";
import palaceIllumination from "./photos/palace-illumination.jpg";
import pool from "./photos/pool.jpg";
import saffron from "./photos/saffron.jpg";
import veena from "./photos/veena.jpg";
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
 * The home pages' photos, each with its credit. To use the hotel's own photography, replace the file and its entry.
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
  ambari: {
    src: ambari,
    alt: "A crisp golden dosa on banana leaf with two chutneys",
    title: "Masala dosa",
    author: "Marajozkee",
    source: `${commons}Masala_dosa_01.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  chamundiTerrace: {
    src: chamundiTerrace,
    alt: "Glazed chicken on skewers over a grill",
    title: "Barbecue chicken",
    author: "Rockstarswapnil",
    source: `${commons}Barbeque_Chicken.JPG`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  palaceGardens: {
    src: palaceGardens,
    alt: "White palace domes above a garden in flower",
    title: "Lalitha Mahal",
    author: "Ezhuttukari",
    source: `${commons}Lalitha_mahal_mysore_ml_wiki.JPG`,
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  veena: {
    src: veena,
    alt: "A polished wooden veena",
    title: "Veena",
    author: "Thamizhpparithi Maari",
    source: `${commons}A_image_of_Veena.JPG`,
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  ayurvedaSpa: {
    src: ayurvedaSpa,
    alt: "Jars of ground herbs, bark, and dried petals",
    title: "Contemporary Ayurveda",
    author: "Hans Vivek",
    source: `${commons}Contemporary_Ayurveda_(156350019).jpeg`,
    ...cc0,
  },
  chamundiHill: {
    src: chamundiHill,
    alt: "The carved tower of the Chamundeshwari temple at dusk",
    title: "Chamundeshwari temple",
    author: "Dr Murali Mohan Gurram",
    source: `${commons}Chamundeshwari_Devi_Temple-Dr._Murali_Mohan_Gurram_(17).jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  palaceIllumination: {
    src: palaceIllumination,
    alt: "Mysore Palace's gateway outlined in lights at night",
    title: "Lit entrance of Amba Vilas Palace",
    author: "Sharvarism",
    source: `${commons}Glorious_lit_entrance_of_Amba_Vilas_Palace.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  courtyardPool: { src: courtyardPool, alt: "A long blue pool in a walled courtyard hung with vines", title: "Swimming pool", author: "Jason Briscoe", source: `${stocksnap}swimming-pool-3HC5EH2ITW`, ...cc0 },
} satisfies Record<string, Photo>;
