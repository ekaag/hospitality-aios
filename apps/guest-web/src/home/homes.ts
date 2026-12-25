import { photos, type Photo } from "./photos";

export interface Place {
  name: string;
  kind: string;
  description: string;
  photo: Photo;
  /** What to ask the concierge about it: hours, menus, and policies come from the hotel's records, never from this page. */
  question: string;
}

export interface Home {
  introduction: string;
  /** The first two lead, in larger pictures. */
  places: readonly Place[];
  events: readonly { name: string; description: string; photo: Photo }[];
}

const venta: Home = {
  introduction: "A riverside hotel on the Strand, with a concierge who answers day and night.",
  places: [
      { name: "The Pool", kind: "Leisure level", description: "Eighteen metres of heated water, indoors, with loungers alongside.", photo: photos.pool, question: "What time does the pool close?" },
      { name: "Deluxe King", kind: "Rooms", description: "A king bed and a view across the city.", photo: photos.deluxeKing, question: "What time is check-out?" },
      { name: "Harbour Grill", kind: "Seafood and grill", description: "Grill classics by the river windows, just off the lobby.", photo: photos.harbourGrill, question: "When does Harbour Grill serve lunch?" },
      { name: "The Lobby Bar", kind: "Drinks and live music", description: "On the left of the lobby, past reception.", photo: photos.lobbyBar, question: "What's on in the lobby bar tonight?" },
      { name: "The Gym", kind: "Leisure level", description: "Cardio machines and free weights in the fitness studio.", photo: photos.gym, question: "When is the gym open?" },
      { name: "Saffron", kind: "Modern Indian", description: "Up the main staircase, with plenty for vegetarians and vegans.", photo: photos.saffron, question: "What vegetarian dishes does Saffron have?" },
  ],
  events: [
      { name: "Jazz night", description: "A live trio in the lobby bar.", photo: photos.jazzNight },
      { name: "Wine tasting", description: "Six English sparkling wines with our sommelier.", photo: photos.wineTasting },
      { name: "Morning yoga", description: "A gentle flow for all levels, mats provided.", photo: photos.yoga },
      { name: "Kids club", description: "Crafts and games for ages 5 to 11.", photo: photos.kidsClub },
  ],
};

const mysore: Home = {
  introduction: "A heritage palace hotel in the heart of Mysuru, with a concierge who answers day and night.",
  places: [
    { name: "The Courtyard Pool", kind: "Palace courtyard", description: "Open-air swimming, shaded by frangipani.", photo: photos.courtyardPool, question: "What time does the pool close?" },
    { name: "Maharaja Suite", kind: "Rooms", description: "Carved rosewood, a king bed, and a view over the palace gardens.", photo: photos.palaceGardens, question: "What time is check-out?" },
    { name: "Ambari", kind: "South Indian", description: "Mysore and Karnataka classics, with lunch served on banana leaf.", photo: photos.ambari, question: "What vegetarian dishes does Ambari have?" },
    { name: "Chamundi Terrace", kind: "Tandoor and grill", description: "Dinner on the rooftop, facing Chamundi Hill.", photo: photos.chamundiTerrace, question: "What kind of food does Chamundi Terrace serve?" },
    { name: "Ayurveda Spa", kind: "Across the courtyard", description: "Abhyanga oil massage, shirodhara, and steam.", photo: photos.ayurvedaSpa, question: "When is the spa open?" },
    { name: "Mysore Palace", kind: "A short walk away", description: "Outlined in lights after dark, and in full view from our roof terrace.", photo: photos.palaceIllumination, question: "When is the palace lit up?" },
  ],
  events: [
    { name: "Carnatic music evening", description: "Veena and mridangam in Durbar Hall.", photo: photos.veena },
    { name: "Sunrise yoga", description: "Ashtanga on the roof terrace, mats provided.", photo: photos.yoga },
    { name: "Chamundi Hill excursion", description: "The temple and the Nandi statue, with a guide.", photo: photos.chamundiHill },
  ],
};

const homes: ReadonlyMap<string, Home> = new Map([
  ["Venta Pillar", venta],
  ["Mysore Grand", mysore],
]);

/**
 * The hotel's home page, by its name; none for a hotel without one, rather than another hotel's.
 */
export function homeOf(hotel: string | undefined): Home | undefined {
  return hotel === undefined ? undefined : homes.get(hotel);
}
