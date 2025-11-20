export interface User {
  id: string;
  name: string;
  age: number;
  location: string;
  bio: string;
  interests: string[];
  travelStyle: 'Budget' | 'Luxury' | 'Adventure' | 'Chill';
  avatar: string;
  verified: boolean;
}

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  description: string;
  hostId: string;
  image: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: {
    time: string;
    activity: string;
    location: string;
    notes: string;
  }[];
}

export interface Itinerary {
  destination: string;
  title: string;
  days: ItineraryDay[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}