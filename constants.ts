import { User, Trip } from './types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    age: 28,
    location: 'New York, USA',
    bio: 'Photographer and coffee lover. I love hiking and finding hidden gems in cities.',
    interests: ['Photography', 'Hiking', 'Foodie', 'Art'],
    travelStyle: 'Adventure',
    avatar: 'https://picsum.photos/seed/alex/200/200',
    verified: true,
  },
  {
    id: '2',
    name: 'Sarah Chen',
    age: 26,
    location: 'Toronto, Canada',
    bio: 'Digital nomad looking for travel buddies for my next Europe trip.',
    interests: ['History', 'Museums', 'Wine', 'Reading'],
    travelStyle: 'Budget',
    avatar: 'https://picsum.photos/seed/sarah/200/200',
    verified: true,
  },
  {
    id: '3',
    name: 'Marcus Johnson',
    age: 32,
    location: 'London, UK',
    bio: 'Luxury traveler enjoying the finer things in life. Planning a trip to Japan.',
    interests: ['Fine Dining', 'Shopping', 'Architecture', 'Tech'],
    travelStyle: 'Luxury',
    avatar: 'https://picsum.photos/seed/marcus/200/200',
    verified: false,
  },
];

export const MOCK_TRIPS: Trip[] = [
  {
    id: 't1',
    destination: 'Kyoto, Japan',
    startDate: '2024-04-10',
    endDate: '2024-04-20',
    budget: 3500,
    description: 'Cherry blossom viewing and temple hopping. Looking for someone who enjoys walking and photography.',
    hostId: '1',
    image: 'https://picsum.photos/seed/kyoto/800/400',
  },
  {
    id: 't2',
    destination: 'Barcelona, Spain',
    startDate: '2024-06-15',
    endDate: '2024-06-22',
    budget: 1200,
    description: 'Tapas, beaches, and Gaudi architecture. Relaxed trip, flexible itinerary.',
    hostId: '2',
    image: 'https://picsum.photos/seed/barcelona/800/400',
  },
  {
    id: 't3',
    destination: 'Reykjavik, Iceland',
    startDate: '2024-09-01',
    endDate: '2024-09-10',
    budget: 2500,
    description: 'Road trip around the Ring Road. Chasing northern lights and waterfalls.',
    hostId: '3',
    image: 'https://picsum.photos/seed/iceland/800/400',
  },
];

export const CURRENT_USER: User = {
  id: 'me',
  name: 'Jordan Lee',
  age: 29,
  location: 'San Francisco, USA',
  bio: 'Software engineer taking a sabbatical. Love spicy food and ancient history.',
  interests: ['Coding', 'History', 'Spicy Food', 'Hiking'],
  travelStyle: 'Adventure',
  avatar: 'https://picsum.photos/seed/jordan/200/200',
  verified: true,
};