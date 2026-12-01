export interface Place {
  _id: string;
  name: string;
  region: string;
  country: string;
  description: string;
  coverImageUrl: string;
  googleMapsUrl: string;
  isPlaceholder: boolean;
  stopCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Stop {
  _id: string;
  placeId: string;
  title: string;
  location: string;
  googleMapsUrl: string;
  startDate: string;
  endDate: string;
  description: string;
  imageUrl: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PlaceWithStops extends Place {
  stops: Stop[];
}

export interface ApiStatus {
  mode: 'mongodb' | 'dev-fallback';
  cloudinary: 'configured' | 'not-configured';
  note: string;
}
