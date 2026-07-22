export type ExperienceCategory = 'Nature' | 'Culture' | 'Food' | 'Adventure';

export type CrowdLevel = 'Calm' | 'Moderate' | 'Popular';

export interface Experience {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly category: ExperienceCategory;
  readonly area: string;
  readonly durationMinutes: number;
  readonly price: number;
  readonly rating: number;
  readonly reviewCount: number;
  readonly walkingMiles: number;
  readonly crowdLevel: CrowdLevel;
  readonly nextSlot: string;
  readonly openUntil: string;
  readonly tags: readonly string[];
  readonly featured?: boolean;
}

export type ExperienceSort = 'recommended' | 'rating' | 'price-low';

export interface PlannerSummary {
  readonly count: number;
  readonly durationMinutes: number;
  readonly totalPrice: number;
  readonly walkingMiles: number;
}
