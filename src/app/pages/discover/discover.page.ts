import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ExperienceCategory, ExperienceSort } from '../../core/models/experience';
import { PlannerStore } from '../../core/services/planner.store';

@Component({
  selector: 'app-discover-page',
  imports: [RouterLink],
  templateUrl: './discover.page.html',
})
export class DiscoverPage {
  readonly planner = inject(PlannerStore);
  readonly categories: readonly (ExperienceCategory | 'All')[] = [
    'All',
    'Nature',
    'Culture',
    'Food',
    'Adventure',
  ];
  readonly plannerOpen = signal(false);
  readonly notice = signal('');

  constructor() {
    this.planner.load();
  }

  updateQuery(event: Event): void {
    this.planner.query.set((event.target as HTMLInputElement).value);
  }

  updateSort(event: Event): void {
    this.planner.sort.set((event.target as HTMLSelectElement).value as ExperienceSort);
  }

  toggleExperience(id: string, title: string): void {
    const wasSelected = this.planner.isSelected(id);
    this.planner.toggleSelection(id);
    this.notice.set(wasSelected ? `${title} removed from your day.` : `${title} added to your day.`);
  }

  optimizeDay(): void {
    this.planner.optimize();
    this.notice.set('Your route is now grouped by area.');
  }

  togglePlanner(): void {
    this.plannerOpen.update((open) => !open);
  }

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;
    if (!hours) return `${remaining}m`;
    return remaining ? `${hours}h ${remaining}m` : `${hours}h`;
  }
}
