import { Experience } from './experience.model';

export const EXPERIENCES: readonly Experience[] = [
  {
    id: 'celebration-lakeside-loop', eyebrow: 'Golden hour favorite', title: 'Celebration Lakeside Loop',
    description: 'A slow, shaded walk through lakeside paths, pocket parks, and local cafés.', category: 'Nature',
    area: 'Celebration', durationMinutes: 90, price: 0, rating: 4.9, reviewCount: 842, walkingMiles: 2.1,
    crowdLevel: 'Calm', nextSlot: 'Anytime', openUntil: '10:00 PM', tags: ['Outdoors', 'Accessible', 'Sunset'], featured: true,
  },
  {
    id: 'winter-park-waterways', eyebrow: 'Local classic', title: 'Winter Park Waterways',
    description: 'Glide past cypress trees, tucked-away homes, and quiet connecting canals.', category: 'Nature',
    area: 'Winter Park', durationMinutes: 60, price: 18, rating: 4.8, reviewCount: 1240, walkingMiles: 0.4,
    crowdLevel: 'Moderate', nextSlot: '11:30 AM', openUntil: '4:00 PM', tags: ['Boat tour', 'Scenic', 'Families'],
  },
  {
    id: 'milk-district-flavor-trail', eyebrow: 'Tastes like Orlando', title: 'Milk District Flavor Trail',
    description: 'A self-guided tasting route through independent kitchens and neighborhood staples.', category: 'Food',
    area: 'Milk District', durationMinutes: 150, price: 42, rating: 4.7, reviewCount: 516, walkingMiles: 1.3,
    crowdLevel: 'Popular', nextSlot: '12:15 PM', openUntil: '9:30 PM', tags: ['Local food', 'Self-guided', 'Indoors'],
  },
  {
    id: 'morse-art-and-mornings', eyebrow: 'Quiet culture pick', title: 'Morse Art & Mornings',
    description: 'A focused gallery visit paired with a relaxed Park Avenue coffee stop.', category: 'Culture',
    area: 'Winter Park', durationMinutes: 120, price: 16, rating: 4.9, reviewCount: 691, walkingMiles: 0.8,
    crowdLevel: 'Calm', nextSlot: '10:00 AM', openUntil: '4:00 PM', tags: ['Art', 'Rain-ready', 'Low walking'],
  },
  {
    id: 'wekiva-springs-paddle', eyebrow: 'Worth the early start', title: 'Wekiva Springs Paddle',
    description: 'Clear water, native wildlife, and a two-hour paddle through protected Florida.', category: 'Adventure',
    area: 'Wekiva', durationMinutes: 180, price: 34, rating: 4.8, reviewCount: 977, walkingMiles: 0.6,
    crowdLevel: 'Moderate', nextSlot: '9:15 AM', openUntil: '6:00 PM', tags: ['Paddling', 'Wildlife', 'Active'],
  },
  {
    id: 'thornton-park-twilight', eyebrow: 'After-dark edit', title: 'Thornton Park Twilight',
    description: 'Design-forward storefronts, lake views, and an easy dinner stop after sunset.', category: 'Food',
    area: 'Downtown', durationMinutes: 135, price: 28, rating: 4.6, reviewCount: 438, walkingMiles: 1.7,
    crowdLevel: 'Popular', nextSlot: '6:30 PM', openUntil: '11:00 PM', tags: ['Evening', 'Dining', 'Walkable'],
  },
];
