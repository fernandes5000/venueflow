export const EXPERIENCE_CATEGORIES = ['Nature', 'Culture', 'Food', 'Adventure'] as const;
export type ExperienceCategory = (typeof EXPERIENCE_CATEGORIES)[number];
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
