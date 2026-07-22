import { Component, inject, LOCALE_ID, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import {
  CrowdLevel,
  ExperienceCategory,
  ExperienceSort,
} from '../../core/models/experience';
import { PlannerStore } from '../../core/services/planner.store';

@Component({
  selector: 'app-discover-page',
  imports: [RouterLink],
  templateUrl: './discover.page.html',
})
export class DiscoverPage {
  private readonly locale = inject(LOCALE_ID);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly currencyFormatter = new Intl.NumberFormat(this.locale, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
  private readonly categoryLabels: Record<ExperienceCategory | 'All', string> = {
    All: $localize`:@@categoryAll:All`,
    Nature: $localize`:@@categoryNature:Nature`,
    Culture: $localize`:@@categoryCulture:Culture`,
    Food: $localize`:@@categoryFood:Food`,
    Adventure: $localize`:@@categoryAdventure:Adventure`,
  };
  private readonly crowdLabels: Record<CrowdLevel, string> = {
    Calm: $localize`:@@crowdCalm:Calm`,
    Moderate: $localize`:@@crowdModerate:Moderate`,
    Popular: $localize`:@@crowdPopular:Popular`,
  };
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
    this.title.setTitle($localize`:@@metaTitle:VenueFlow — Make the most of Orlando`);
    this.meta.updateTag({
      name: 'description',
      content: $localize`:@@metaDescription:A fast, thoughtful planner for unforgettable Central Florida experiences.`,
    });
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
    this.notice.set(
      wasSelected
        ? $localize`:@@noticeExperienceRemoved:${title}:experienceTitle: removed from your day.`
        : $localize`:@@noticeExperienceAdded:${title}:experienceTitle: added to your day.`,
    );
  }

  optimizeDay(): void {
    this.planner.optimize();
    this.notice.set($localize`:@@noticeRouteOptimized:Your route is now grouped by area.`);
  }

  togglePlanner(): void {
    this.plannerOpen.update((open) => !open);
  }

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;
    if (!hours) return $localize`:@@durationMinutesOnly:${remaining}:minutes: min`;
    if (!remaining) return $localize`:@@durationHoursOnly:${hours}:hours: hr`;
    return $localize`:@@durationHoursAndMinutes:${hours}:hours: hr ${remaining}:minutes: min`;
  }

  categoryLabel(category: ExperienceCategory | 'All'): string {
    return this.categoryLabels[category];
  }

  crowdLabel(level: CrowdLevel): string {
    return this.crowdLabels[level];
  }

  priceLabel(price: number): string {
    if (price === 0) return $localize`:@@priceFree:Free`;
    const formattedPrice = this.formatCurrency(price);
    return $localize`:@@pricePerGuest:${formattedPrice}:price: / guest`;
  }

  formatCurrency(price: number): string {
    return this.currencyFormatter.format(price);
  }

  resultLabel(count: number): string {
    return count === 1
      ? $localize`:@@resultCountOne:1 considered pick`
      : $localize`:@@resultCountMany:${count}:count: considered picks`;
  }

  choiceLabel(count: number): string {
    if (count === 1) return $localize`:@@plannerChoiceOne:1 good choice`;
    return count
      ? $localize`:@@plannerChoiceMany:${count}:count: good choices`
      : $localize`:@@plannerEmptyTitle:A little breathing room`;
  }

  selectionLabel(id: string): string {
    return this.planner.isSelected(id)
      ? $localize`:@@selectionAdded:Added`
      : $localize`:@@selectionAdd:Add to day`;
  }

  viewLabel(title: string): string {
    return $localize`:@@viewExperienceLabel:View ${title}:experienceTitle:`;
  }

  ratingLabel(rating: number): string {
    return $localize`:@@ratingAriaLabel:Rated ${rating}:rating: out of 5`;
  }

  removeLabel(title: string): string {
    return $localize`:@@removeExperienceLabel:Remove ${title}:experienceTitle:`;
  }

  mobilePlannerAction(): string {
    return this.plannerOpen()
      ? $localize`:@@mobilePlannerClose:Close`
      : $localize`:@@mobilePlannerView:View`;
  }
}
