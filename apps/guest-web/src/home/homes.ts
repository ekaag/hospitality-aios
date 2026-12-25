import { photos, type Photo } from "./photos";

export type PlaceGroup = "rooms" | "dining" | "leisure";

export interface Place {
  name: string;
  kind: string;
  group: PlaceGroup;
  /** One line, for its card. */
  description: string;
  /** What it is like to be there. Hours, prices, and rules come from the hotel's records, never from this page. */
  story: string;
  features: readonly string[];
  /** The first is on its card. */
  photos: readonly [Photo, ...Photo[]];
  /** What to ask the concierge about it. */
  question: string;
  /** The amenity or restaurant it is in the hotel's records, by name; absent for a room. */
  record?: string;
  /** Whether it has menus. */
  serves?: boolean;
}

export interface Home {
  introduction: string;
  places: readonly Place[];
  events: readonly { name: string; description: string; photo: Photo }[];
}

const venta: Home = {
  introduction: "A riverside hotel on the Strand, with a concierge who answers day and night.",
  places: [
    {
      name: "Deluxe King",
      kind: "For two",
      group: "rooms",
      description: "A king bed and a view across the city.",
      story: "Tall windows, lamplight, and a bed made for sleeping late. The desk faces the view, and the curtains shut out the Strand completely when you have seen enough of it.",
      features: ["King bed with cotton sheets and a choice of pillows", "City view", "Marble bathroom with a bath and a shower", "Writing desk, kettle, and minibar"],
      photos: [photos.deluxeKing, photos.bathroom],
      question: "What time is check-out?",
    },
    {
      name: "River Suite",
      kind: "For three",
      group: "rooms",
      description: "A sitting room of its own, with the Thames below.",
      story: "Two rooms in a row along the river side of the hotel. Have breakfast on the sofa, watch the boats go under Waterloo Bridge, and close the door on it all at night.",
      features: ["Separate sitting room with a sofa bed", "King bed", "River view from both rooms", "Marble bathroom with a deep bath"],
      photos: [photos.riverSuite, photos.thames, photos.bathroom],
      question: "What time is check-in?",
    },
    {
      name: "Saffron",
      kind: "Modern Indian",
      group: "dining",
      description: "Up the main staircase, with plenty for vegetarians and vegans.",
      story: "The tandoor is lit every afternoon and the spices are ground in the kitchen. Order for the table: a biryani, a slow-cooked curry, something from the grill, and enough naan to go round.",
      features: ["Vegetarian and vegan dishes in every course", "A charcoal tandoor", "Tables for two up to twelve"],
      photos: [photos.saffron, photos.saffronRoom, photos.biryani, photos.paneer],
      question: "What vegetarian dishes does Saffron have?",
      record: "Saffron",
      serves: true,
    },
    {
      name: "Harbour Grill",
      kind: "Seafood and grill",
      group: "dining",
      description: "Grill classics by the river windows, just off the lobby.",
      story: "Shellfish on ice, whole fish off the bone, and steaks from the grill, with the Thames going by outside. Lunch is relaxed; at dinner the lights go down.",
      features: ["River windows along one side", "Oysters and shellfish", "Steaks aged on the bone"],
      photos: [photos.harbourGrill, photos.oysters, photos.fishAndChips],
      question: "What kind of food does Harbour Grill serve?",
      record: "Harbour Grill",
      serves: true,
    },
    {
      name: "River Lounge",
      kind: "Breakfast and afternoon tea",
      group: "dining",
      description: "Eggs and coffee in the morning, scones in the afternoon.",
      story: "One flight up from the lobby and level with the treetops on the Embankment. Mornings are for a proper cooked breakfast. In the afternoon the same tables are laid with tiered stands and silver teapots.",
      features: ["Breakfast cooked to order", "Scones baked here every day", "A vegetarian afternoon tea"],
      photos: [photos.afternoonTea, photos.riverLounge, photos.englishBreakfast],
      question: "What comes with afternoon tea?",
      record: "River Lounge",
      serves: true,
    },
    {
      name: "The Lobby Bar",
      kind: "Drinks and live music",
      group: "dining",
      description: "On the left of the lobby, past reception.",
      story: "Low light, a long counter, and bartenders who remember what you had last night. The trio sets up in the corner on jazz nights.",
      features: ["Classic and house cocktails", "Alcohol-free cocktails", "Small plates to share"],
      photos: [photos.lobbyBar, photos.negroni, photos.jazzNight],
      question: "What cocktails does the bar make?",
      record: "The Lobby Bar",
      serves: true,
    },
    {
      name: "In-Room Dining",
      kind: "Brought to your door",
      group: "dining",
      description: "Comfort food on a tray, without leaving your room.",
      story: "For the late arrival, the early meeting, or the film you are halfway through. Ask the concierge here in the chat, or call down from the phone by the bed.",
      features: ["Breakfast, sandwiches, pizza, and burgers", "Laid out at your table by the window"],
      photos: [photos.roomTray, photos.clubSandwich],
      question: "What is on the room service menu?",
      record: "In-Room Dining",
      serves: true,
    },
    {
      name: "The Pool",
      kind: "Leisure level",
      group: "leisure",
      description: "Eighteen metres of heated water, indoors, with loungers alongside.",
      story: "Below the street and out of the weather. Early mornings are for lengths; later on, bring a book and take a lounger.",
      features: ["18 metres long and 1.4 metres deep", "Heated to 29 degrees", "Towels and loungers at the poolside"],
      photos: [photos.pool, photos.showers],
      question: "What time does the pool close?",
      record: "Pool",
    },
    {
      name: "The Spa",
      kind: "Leisure level",
      group: "leisure",
      description: "Massages and facials in three quiet rooms.",
      story: "Warm stone, low light, and nobody in a hurry. Come a little early for ginger tea, and stay in the relaxation room afterwards for as long as you like.",
      features: ["Three treatment rooms, one for couples", "Massages and facials", "A relaxation room"],
      photos: [photos.spa, photos.spaDetail],
      question: "When is the spa open?",
      record: "The Spa",
    },
    {
      name: "Sauna and Steam",
      kind: "Leisure level",
      group: "leisure",
      description: "Cedar heat, eucalyptus steam, and a cold plunge shower.",
      story: "Through the pool hall, by the changing rooms. Ten minutes of heat, a cold shower, a rest, and then again.",
      features: ["Cedar sauna", "Eucalyptus steam room", "Cold plunge shower"],
      photos: [photos.sauna, photos.showers],
      question: "When is the sauna open?",
      record: "Sauna and Steam",
    },
    {
      name: "The Gym",
      kind: "Leisure level",
      group: "leisure",
      description: "Cardio machines and free weights in the fitness studio.",
      story: "Bright, and quiet by mid-morning. There is space to stretch, and water and towels by the door, so bring only your shoes.",
      features: ["Treadmills, bikes, and rowers", "Free weights to 40 kg", "A stretching area with mats"],
      photos: [photos.gym, photos.dumbbells],
      question: "When is the gym open?",
      record: "Gym",
    },
    {
      name: "The Library",
      kind: "First floor",
      group: "leisure",
      description: "Desks, deep armchairs, and two meeting rooms.",
      story: "Somewhere to finish the presentation, or to avoid it. The front half has desks and a printer; the back half has armchairs and shelves of London history.",
      features: ["Desks with power and fast Wi-Fi", "A printer and scanner", "Two meeting rooms for up to eight"],
      photos: [photos.library],
      question: "When is the library open?",
      record: "The Library",
    },
    {
      name: "The Playroom",
      kind: "First floor",
      group: "leisure",
      description: "Building blocks, books, and a dressing-up box.",
      story: "A room where nobody minds the noise. Kids club takes over some afternoons, with paint and paper everywhere.",
      features: ["For ages 3 to 11", "Building blocks, puzzles, and books", "Home of the kids club"],
      photos: [photos.playroom, photos.kidsClub],
      question: "When is the playroom open?",
      record: "The Playroom",
    },
  ],
  events: [
    { name: "Jazz night", description: "A live trio in the lobby bar.", photo: photos.jazzNight },
    { name: "Wine tasting", description: "Six English sparkling wines with our sommelier.", photo: photos.wineTasting },
    { name: "Morning yoga", description: "A gentle flow for all levels, mats provided.", photo: photos.yoga },
    { name: "Kids club", description: "Crafts and games for ages 5 to 11.", photo: photos.kidsClub },
    { name: "Scone masterclass", description: "Bake with our pastry chef, then eat the results.", photo: photos.scones },
    { name: "Thames walk", description: "Along the Embankment with our concierge.", photo: photos.thames },
  ],
};

const mysore: Home = {
  introduction: "A heritage palace hotel in the heart of Mysuru, with a concierge who answers day and night.",
  places: [
    {
      name: "Maharaja Suite",
      kind: "For two",
      group: "rooms",
      description: "Carved rosewood, a king bed, and a view over the palace gardens.",
      story: "High ceilings, a four-poster carved in the workshops of Mysuru, and shutters that open onto the gardens. Mornings start with birdsong and filter coffee.",
      features: ["King four-poster bed in carved rosewood", "Palace-garden view", "Marble bathroom with a deep bath", "Mysore silk furnishings"],
      photos: [photos.palaceGardens, photos.palaceColonnade],
      question: "What time is check-out?",
    },
    {
      name: "Palace Room",
      kind: "For two",
      group: "rooms",
      description: "Block-printed cottons and a window on the courtyard.",
      story: "Smaller than the suites and every bit as calm, around the courtyard and close to the pool.",
      features: ["King bed", "Courtyard view", "Walk-in shower", "Sandalwood soap from Mysuru"],
      photos: [photos.palaceRoom],
      question: "What time is check-in?",
    },
    {
      name: "Ambari",
      kind: "South Indian",
      group: "dining",
      description: "Mysore and Karnataka classics, with lunch served on banana leaf.",
      story: "Named after the golden seat carried by the lead elephant at Dasara. Dosas come crisp from the griddle at breakfast, lunch is laid out on a leaf, and dinner ends with Mysore pak.",
      features: ["Dosas and idlis made to order", "Banana-leaf lunch", "Mostly vegetarian"],
      photos: [photos.ambari, photos.idliVada, photos.mysorePak],
      question: "What vegetarian dishes does Ambari have?",
      record: "Ambari",
      serves: true,
    },
    {
      name: "Chamundi Terrace",
      kind: "Tandoor and grill",
      group: "dining",
      description: "Dinner on the rooftop, facing Chamundi Hill.",
      story: "Come for sunset, when the temple lights come on across the hill. The tandoor is at the far end, so you will smell dinner before you see it.",
      features: ["Open-air rooftop tables", "A charcoal tandoor", "Views of Chamundi Hill and Mysore Palace"],
      photos: [photos.chamundiTerrace, photos.palaceIllumination, photos.paneer],
      question: "What kind of food does Chamundi Terrace serve?",
      record: "Chamundi Terrace",
      serves: true,
    },
    {
      name: "Ambavilas Lounge",
      kind: "High tea and drinks",
      group: "dining",
      description: "Filter coffee in the afternoon, cocktails after dark.",
      story: "Past the brass doors off Durbar Hall. The afternoon belongs to high tea and tumblers of frothing coffee, the evening to gin, ginger, and jasmine.",
      features: ["Chikmagalur filter coffee", "High tea with Maddur vada", "Cocktails and alcohol-free coolers"],
      photos: [photos.ambavilasLounge, photos.filterCoffee, photos.mysorePak],
      question: "What comes with high tea?",
      record: "Ambavilas Lounge",
      serves: true,
    },
    {
      name: "In-Room Dining",
      kind: "Brought to your door",
      group: "dining",
      description: "Curd rice, biryani, and kathi rolls, brought to your room.",
      story: "For the days when the palace, the market, and the hill have worn you out. Ask the concierge here in the chat, or call down.",
      features: ["South and North Indian favourites", "Mild dishes for children on request"],
      photos: [photos.biryani, photos.paneer],
      question: "What is on the room service menu?",
      record: "In-Room Dining",
      serves: true,
    },
    {
      name: "The Courtyard Pool",
      kind: "Palace courtyard",
      group: "leisure",
      description: "Open-air swimming, shaded by frangipani.",
      story: "Blossom on the water and arches on every side. It is coolest before breakfast and prettiest at dusk, when the lamps are lit.",
      features: ["20 metres long, in the open air", "Day beds under the trees", "Towels at the poolside"],
      photos: [photos.courtyardPool],
      question: "What time does the pool close?",
      record: "Courtyard Pool",
    },
    {
      name: "Ayurveda Spa",
      kind: "Across the courtyard",
      group: "leisure",
      description: "Abhyanga oil massage, shirodhara, and steam.",
      story: "Treatments follow the old texts, with oils warmed and herbs ground here. A short talk with the therapist comes first, so that the oil suits you.",
      features: ["Four treatment rooms", "Oils and herbs prepared here", "Herbal steam after a massage"],
      photos: [photos.ayurvedaSpa, photos.spices],
      question: "When is the spa open?",
      record: "Ayurveda Spa",
    },
    {
      name: "The Gym",
      kind: "Garden level",
      group: "leisure",
      description: "Modern machines, and the Indian clubs wrestlers train with.",
      story: "Mysuru has been a wrestling city for centuries, so alongside the treadmills there is a rack of wooden clubs. Ask to be shown the first few swings.",
      features: ["Treadmills and cross-trainers", "Free weights and Indian clubs", "Towels and water"],
      photos: [photos.dumbbells],
      question: "When is the gym open?",
      record: "Gym",
    },
    {
      name: "The Royal Library",
      kind: "First floor",
      group: "leisure",
      description: "Books on the Wodeyars, chess tables, and deep armchairs.",
      story: "At the head of the marble staircase. Read about the kings who built the city, or sit down to chess, a game this court loved.",
      features: ["Books on Mysuru, its kings, and its painters", "Chess tables", "A quiet room for the afternoon"],
      photos: [photos.chess, photos.library],
      question: "When is the library open?",
      record: "Royal Library",
    },
    {
      name: "The Toy Room",
      kind: "Garden level",
      group: "leisure",
      description: "Lacquered wooden toys from Channapatna, up the road.",
      story: "The town of Channapatna has turned toys on the lathe for two hundred years and coloured them with vegetable dyes. Here they are for playing with.",
      features: ["For ages 3 to 10", "Channapatna toys, puzzles, and picture books", "Beside the pool"],
      photos: [photos.channapatnaToys],
      question: "When is the toy room open?",
      record: "Toy Room",
    },
    {
      name: "Mysore Palace",
      kind: "A short walk away",
      group: "leisure",
      description: "Outlined in lights after dark, and in full view from our roof terrace.",
      story: "The seat of the Wodeyars, rebuilt in 1912 with stained glass, carved doors, and a gilded durbar hall. Go in the late afternoon and stay for the lights.",
      features: ["A short walk from the Elephant Gate", "Guided walks with our concierge", "Best seen from the roof terrace when lit"],
      photos: [photos.palaceIllumination],
      question: "When is the palace lit up?",
    },
  ],
  events: [
    { name: "Palace illumination walk", description: "To the palace on foot, to see it lit.", photo: photos.palaceIllumination },
    { name: "Carnatic music evening", description: "Veena and mridangam in Durbar Hall.", photo: photos.veena },
    { name: "Sunrise yoga", description: "Ashtanga on the roof terrace, mats provided.", photo: photos.yoga },
    { name: "Chamundi Hill excursion", description: "The temple and the Nandi statue, with a guide.", photo: photos.chamundiHill },
    { name: "Silk weaving visit", description: "Mysore silk, on the loom.", photo: photos.silkLoom },
    { name: "Mysore cooking class", description: "Masala dosa and Mysore pak with Ambari's chef.", photo: photos.spices },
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
