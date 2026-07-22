import { computed, inject, Injectable, signal } from '@angular/core';
import { finalize, take } from 'rxjs';

import { EXPERIENCE_FALLBACK } from '../data/experience-fallback';
import {
  Experience,
  ExperienceCategory,
  ExperienceSort,
  PlannerSummary,
} from '../models/experience';
import { ExperienceApiService } from './experience-api.service';

@Injectable({ providedIn: 'root' })
export class PlannerStore {
  private readonly api = inject(ExperienceApiService);
  private readonly experiencesState = signal<readonly Experience[]>([]);
  private readonly selectedIdsState = signal<readonly string[]>([]);
  private loaded = false;

  readonly loading = signal(false);
  readonly usingFallback = signal(false);
  readonly query = signal('');
  readonly category = signal<ExperienceCategory | 'All'>('All');
  readonly sort = signal<ExperienceSort>('recommended');
  readonly experiences = this.experiencesState.asReadonly();
  readonly selectedIds = this.selectedIdsState.asReadonly();

  readonly filteredExperiences = computed(() => {
    const query = this.query().trim().toLocaleLowerCase();
    const category = this.category();
    const sort = this.sort();

    const filtered = this.experiencesState().filter((experience) => {
      const matchesCategory = category === 'All' || experience.category === category;
      const haystack = [
        experience.title,
        experience.description,
        experience.area,
        ...experience.tags,
      ]
        .join(' ')
        .toLocaleLowerCase();
      return matchesCategory && (!query || haystack.includes(query));
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'price-low') return a.price - b.price;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  });

  readonly selectedExperiences = computed(() => {
    const byId = new Map(this.experiencesState().map((item) => [item.id, item]));
    return this.selectedIdsState()
      .map((id) => byId.get(id))
      .filter((item): item is Experience => Boolean(item));
  });

  readonly summary = computed<PlannerSummary>(() =>
    this.selectedExperiences().reduce(
      (summary, experience) => ({
        count: summary.count + 1,
        durationMinutes: summary.durationMinutes + experience.durationMinutes,
        totalPrice: summary.totalPrice + experience.price,
        walkingMiles: Number((summary.walkingMiles + experience.walkingMiles).toFixed(1)),
      }),
      { count: 0, durationMinutes: 0, totalPrice: 0, walkingMiles: 0 },
    ),
  );

  load(): void {
    if (this.loaded || this.loading()) return;
    this.loading.set(true);

    this.api
      .list()
      .pipe(
        take(1),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (experiences) => {
          this.experiencesState.set(experiences);
          this.usingFallback.set(false);
          this.loaded = true;
        },
        error: () => {
          this.experiencesState.set(EXPERIENCE_FALLBACK);
          this.usingFallback.set(true);
          this.loaded = true;
        },
      });
  }

  toggleSelection(id: string): void {
    this.selectedIdsState.update((ids) =>
      ids.includes(id) ? ids.filter((current) => current !== id) : [...ids, id],
    );
  }

  remove(id: string): void {
    this.selectedIdsState.update((ids) => ids.filter((current) => current !== id));
  }

  clear(): void {
    this.selectedIdsState.set([]);
  }

  optimize(): void {
    const byId = new Map(this.experiencesState().map((item) => [item.id, item]));
    this.selectedIdsState.update((ids) =>
      [...ids].sort((left, right) => {
        const leftItem = byId.get(left);
        const rightItem = byId.get(right);
        return (leftItem?.area ?? '').localeCompare(rightItem?.area ?? '');
      }),
    );
  }

  isSelected(id: string): boolean {
    return this.selectedIdsState().includes(id);
  }
}
