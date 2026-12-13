import type { RoomDTO } from "@/types/room";


// static room data for now, will be fetched from backend later
export const ROOMS: RoomDTO[] = [
  {
    id: 1,
    slug: "garden-suite",
    name: "Garden Suite",
    description:
      "A calm ground-floor suite opening onto our private garden. Soft linens, a deep bathtub and morning light.",
    capacity: 2,
    sizeSqm: 32,
    bed: "King bed",
    pricePerNight: 180,
    imageUrl:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=75",
    amenities: ["garden", "bathtub", "wifi", "coffee"],
  },
  {
    id: 2,
    slug: "ocean-view-room",
    name: "Ocean View Room",
    description:
      "Bright and airy with a furnished balcony overlooking the bay. Perfect for slow evenings with a glass of wine.",
    capacity: 2,
    sizeSqm: 28,
    bed: "Queen bed",
    pricePerNight: 220,
    imageUrl:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=75",
    amenities: ["view", "balcony", "ac", "wifi"],
  },
  {
    id: 3,
    slug: "cozy-loft",
    name: "Cozy Loft",
    description:
      "Our top-floor hideaway with exposed beams, a reading nook and a smart TV for rainy days.",
    capacity: 2,
    sizeSqm: 24,
    bed: "Double bed",
    pricePerNight: 140,
    imageUrl:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=75",
    amenities: ["tv", "wifi", "coffee", "ac"],
  },
];

export const HERO_IMAGE = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=2000&q=75";
