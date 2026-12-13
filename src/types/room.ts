export type Amenity =
  | "wifi"
  | "bathtub"
  | "coffee"
  | "ac"
  | "balcony"
  | "tv"
  | "view"
  | "garden";

export interface RoomDTO {
  id: number;
  slug: string;
  name: string;
  description: string;
  capacity: number;
  sizeSqm: number;
  bed: string;
  pricePerNight: number;
  imageUrl: string;
  amenities: Amenity[];
  // probably will increase after backend
}

export interface RoomAvailabilityDTO extends RoomDTO {
  available: boolean;
}
