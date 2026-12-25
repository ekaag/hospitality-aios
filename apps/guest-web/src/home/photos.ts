import type { PhotoCredit } from "@hospitalityos/theme";
import afternoonTea from "./photos/afternoon-tea.jpg";
import ambari from "./photos/ambari.jpg";
import ambavilasLounge from "./photos/ambavilas-lounge.jpg";
import ayurvedaSpa from "./photos/ayurveda-spa.jpg";
import bathroom from "./photos/bathroom.jpg";
import biryani from "./photos/biryani.jpg";
import chamundiHill from "./photos/chamundi-hill.jpg";
import chamundiTerrace from "./photos/chamundi-terrace.jpg";
import channapatnaToys from "./photos/channapatna-toys.jpg";
import chess from "./photos/chess.jpg";
import clubSandwich from "./photos/club-sandwich.jpg";
import courtyardPool from "./photos/courtyard-pool.jpg";
import deluxeKing from "./photos/deluxe-king.jpg";
import dumbbells from "./photos/dumbbells.jpg";
import englishBreakfast from "./photos/english-breakfast.jpg";
import filterCoffee from "./photos/filter-coffee.jpg";
import fishAndChips from "./photos/fish-and-chips.jpg";
import gym from "./photos/gym.jpg";
import harbourGrill from "./photos/harbour-grill.jpg";
import idliVada from "./photos/idli-vada.jpg";
import jazzNight from "./photos/jazz-night.jpg";
import kidsClub from "./photos/kids-club.jpg";
import library from "./photos/library.jpg";
import lobbyBar from "./photos/lobby-bar.jpg";
import mysorePak from "./photos/mysore-pak.jpg";
import negroni from "./photos/negroni.jpg";
import oysters from "./photos/oysters.jpg";
import palaceColonnade from "./photos/palace-colonnade.jpg";
import palaceGardens from "./photos/palace-gardens.jpg";
import palaceIllumination from "./photos/palace-illumination.jpg";
import palaceRoom from "./photos/palace-room.jpg";
import paneer from "./photos/paneer.jpg";
import playroom from "./photos/playroom.jpg";
import pool from "./photos/pool.jpg";
import riverLounge from "./photos/river-lounge.jpg";
import riverSuite from "./photos/river-suite.jpg";
import roomTray from "./photos/room-tray.jpg";
import saffronRoom from "./photos/saffron-room.jpg";
import saffron from "./photos/saffron.jpg";
import sauna from "./photos/sauna.jpg";
import scones from "./photos/scones.jpg";
import showers from "./photos/showers.jpg";
import silkLoom from "./photos/silk-loom.jpg";
import spaDetail from "./photos/spa-detail.jpg";
import spa from "./photos/spa.jpg";
import spices from "./photos/spices.jpg";
import thames from "./photos/thames.jpg";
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
  bathroom: {
    src: bathroom,
    alt: "A deep white bath beneath a window, with wicker chairs either side",
    title: "Spa bath and chairs",
    author: "Basile Morin",
    source: `${commons}Spa_bath_and_chairs_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  riverSuite: {
    src: riverSuite,
    alt: "A pale sitting room with a sofa and a modern chandelier",
    title: "Abraj Suites living room, Doha",
    author: "Abraj Hotels & Real Estate",
    source: `${commons}Abraj_Suites_Hotel_suite_living_room,_Doha.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  thames: {
    src: thames,
    alt: "The lights of London across the Thames at night",
    title: "The River Thames on a late summer evening",
    author: "Peter Richardson",
    source: `${commons}The_River_Thames_on_a_late_summer_evening_-_geograph.org.uk_-_7809078.jpg`,
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0",
  },
  biryani: {
    src: biryani,
    alt: "Vegetable biryani with mint in a metal bowl",
    title: "Indian Veg Biryani",
    author: "Farhun Sayyed",
    source: `${commons}Indian_Veg_Biryani.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  paneer: {
    src: paneer,
    alt: "Charred paneer tikka with onion and peppers",
    title: "Paneer Tikka in India",
    author: "Rutvi Mistry",
    source: `${commons}Paneer_Tikka_in_India.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  saffronRoom: {
    src: saffronRoom,
    alt: "A restaurant hung with greenery, with an open bar behind",
    title: "Great Indian, Upper Holloway",
    author: "Ewan-M",
    source: `${commons}Great_Indian,_Upper_Holloway,_N19.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  oysters: {
    src: oysters,
    alt: "Oysters on a plate with lemon",
    title: "Oysters",
    author: "Ryan Snyder",
    source: `${commons}Ryan_Snyder_-_(8293859702).jpg`,
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  fishAndChips: {
    src: fishAndChips,
    alt: "Battered fish and chips with lemon, salad, and tartare sauce",
    title: "Fish and chips",
    author: "Executioner",
    source: `${commons}Fish_and_chips_(crop).jpg`,
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  afternoonTea: {
    src: afternoonTea,
    alt: "Scones with jam and cream beside a flowered teapot on a tray",
    title: "Teatime",
    author: "CharmaineZoe's Marvelous Melange",
    source: `${commons}Teatime!_Pot_of_Tea_for_One_(Darjeeling_Imperial_Muscatel_loose_leaf)_and_a_couple_of_fruit_scones_with_strawberry_jam_%26_clotted_cream.jpg`,
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  riverLounge: {
    src: riverLounge,
    alt: "A white dining room with round tables laid with linen",
    title: "Restaurant room, Amantaka",
    author: "Basile Morin",
    source: `${commons}Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  englishBreakfast: {
    src: englishBreakfast,
    alt: "A cooked breakfast with scrambled eggs, beans, and a croissant",
    title: "A Full English Breakfast from Sidewalk Cafe",
    author: "Peachyeung316",
    source: `${commons}A_Full_English_Breakfast_from_Sidewalk_Cafe.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  negroni: {
    src: negroni,
    alt: "A Negroni with a twist of orange",
    title: "Negroni",
    author: "Geoff Peters",
    source: `${commons}Negroni_served_in_Vancouver_BC.jpg`,
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  roomTray: {
    src: roomTray,
    alt: "Breakfast on a wooden tray, set down on a bed",
    title: "Breakfast tray, Barcelona",
    author: "Toa Heftiba",
    source: `${commons}Barcelona,_Spain_(Unsplash_cVAEJL4rq8Y).jpg`,
    ...cc0,
  },
  clubSandwich: {
    src: clubSandwich,
    alt: "A club sandwich with fries and ketchup",
    title: "Club sandwich for room service",
    author: "N509FZ",
    source: `${commons}City_Centre_Club_Sandwich_for_room_service_at_Holiday_Inn_Qingdao_City_Centre_(20191004082448).jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  spa: {
    src: spa,
    alt: "Massage tables made up with white linen in a quiet room",
    title: "Spa massage parlour, Amantaka",
    author: "Basile Morin",
    source: `${commons}Spa_massage_parlor_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  spaDetail: {
    src: spaDetail,
    alt: "White robes and slippers outside a treatment room",
    title: "Spa bathrobes, Amantaka",
    author: "Basile Morin",
    source: `${commons}Spa_bathrobes_and_massage_parlor_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  sauna: {
    src: sauna,
    alt: "Tiered benches in a wood-lined sauna",
    title: "Sauna, Amantaka",
    author: "Basile Morin",
    source: `${commons}Sauna_of_the_spa_at_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  showers: {
    src: showers,
    alt: "Stone showers beside a plunge pool",
    title: "Indoor pool and shower, Amantaka",
    author: "Basile Morin",
    source: `${commons}Indoor_pool_and_shower_of_spa_at_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos_front_view.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  dumbbells: {
    src: dumbbells,
    alt: "Dumbbells on a rack",
    title: "Dumbbells on rack",
    author: "Santeri Viinamäki",
    source: `${commons}Dumbbells_on_rack_20180112.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  library: {
    src: library,
    alt: "A library with tall wooden bookcases and a round marble table",
    title: "Interior of the library, Amantaka",
    author: "Basile Morin",
    source: `${commons}Interior_of_the_library_at_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  playroom: {
    src: playroom,
    alt: "Wooden alphabet blocks",
    title: "Children's number blocks",
    author: "perpetual.fostering",
    source: `${commons}Children's_number_blocks_being_used_for_learning_to_count_-_51069936953.jpg`,
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  scones: {
    src: scones,
    alt: "Scones with bowls of clotted cream and jam",
    title: "Classic cream tea - Nymans Garden Riding House",
    author: "Andy Li",
    source: `${commons}Classic_cream_tea_-_Nymans_Garden_Riding_House.jpg`,
    ...cc0,
  },
  palaceColonnade: {
    src: palaceColonnade,
    alt: "A white and green palace colonnade",
    title: "Lalitha Mahal Palace Hotel, Mysore",
    author: "Curt Smith",
    source: `${commons}Lalitha_Mahal_Palace_Hotel,_Mysore7.jpg`,
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  palaceRoom: {
    src: palaceRoom,
    alt: "A carved four-poster bed with white drapes",
    title: "Canopy bed, Amantaka Suite",
    author: "Basile Morin",
    source: `${commons}Canopy_bed_of_Amantaka_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos_5x4.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  idliVada: {
    src: idliVada,
    alt: "Idli and vada with chutney",
    title: "Breakfast South India",
    author: "Harsha K R",
    source: `${commons}Breakfast_South_India.jpg`,
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0",
  },
  mysorePak: {
    src: mysorePak,
    alt: "Mysore pak on silk beside a lamp",
    title: "Ghee Mysore Pak",
    author: "Vaidehi Pujary",
    source: `${commons}Ghee_Mysore_Pak.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  ambavilasLounge: {
    src: ambavilasLounge,
    alt: "A palace dining room with mirrors and chandeliers",
    title: "Restaurant interior, Usha Kiran Palace",
    author: "Deepak-nsk",
    source: `${commons}Restaurant_interior_at_Usha_Kiran_Palace_hotel,_Gwalior.jpg`,
    ...cc0,
  },
  filterCoffee: {
    src: filterCoffee,
    alt: "South Indian filter coffee in brass",
    title: "Filter coffee",
    author: "Pranchiyettan",
    source: `${commons}GKN_Filter_Coffee_DSC_1038.JPG`,
    licence: "CC BY-SA 2.5 IN",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.5/in/deed.en",
  },
  spices: {
    src: spices,
    alt: "Lentils, seeds, and ground spices in a round steel box",
    title: "Common Indian household spices",
    author: "Pamri",
    source: `${commons}Common_Indian_household_spices_in_a_bowl.jpg`,
    licence: "Public domain",
    licenceUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
  },
  chess: {
    src: chess,
    alt: "A carved wooden chess table set for a game",
    title: "Atypical chess pieces",
    author: "Tournasol7",
    source: `${commons}Atypical_chess_pieces_(1).jpg`,
    licence: "CC BY 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by/4.0",
  },
  channapatnaToys: {
    src: channapatnaToys,
    alt: "Red and white lacquered wooden toys",
    title: "Channapatna toys",
    author: "MaximusPrasad",
    source: `${commons}Channapatna_toys06.jpg`,
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  silkLoom: {
    src: silkLoom,
    alt: "Red silk on a handloom",
    title: "Silk handloom, Salem",
    author: "Selvaganesh17",
    source: `${commons}Silk_Handloom_Salem_TN_-_2.jpg`,
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
} satisfies Record<string, Photo>;
