import { Component, computed, effect, inject, LOCALE_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, switchMap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

import { EXPERIENCE_FALLBACK } from '../../core/data/experience-fallback';
import { CrowdLevel, ExperienceCategory } from '../../core/models/experience';
import { ExperienceApiService } from '../../core/services/experience-api.service';
import { PlannerStore } from '../../core/services/planner.store';

@Component({
  selector: 'app-experience-detail-page',
  imports: [RouterLink],
  templateUrl: './experience-detail.page.html',
})
export class ExperienceDetailPage {
  private readonly locale = inject(LOCALE_ID);
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ExperienceApiService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly currencyFormatter = new Intl.NumberFormat(this.locale, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
  private readonly distanceFormatter = new Intl.NumberFormat(this.locale, {
    style: 'unit',
    unit: 'mile',
    unitDisplay: 'long',
    maximumFractionDigits: 1,
  });
  private readonly categoryLabels: Record<ExperienceCategory, string> = {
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

  readonly experience = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('id') ?? ''),
      switchMap((id) =>
        this.api.getById(id).pipe(
          catchError(() => of(EXPERIENCE_FALLBACK.find((item) => item.id === id) ?? null)),
        ),
      ),
    ),
    { initialValue: null },
  );

  readonly durationLabel = computed(() => {
    const minutes = this.experience()?.durationMinutes ?? 0;
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;
    if (!hours) return $localize`:@@detailDurationMinutes:${remaining}:minutes: min`;
    if (!remaining) return $localize`:@@detailDurationHours:${hours}:hours: hr`;
    return $localize`:@@detailDurationHoursMinutes:${hours}:hours: hr ${remaining}:minutes: min`;
  });

  constructor() {
    this.planner.load();
    effect(() => {
      const experience = this.experience();
      if (!experience) return;
      this.title.setTitle(`${experience.title} — VenueFlow`);
      this.meta.updateTag({ name: 'description', content: experience.description });
    });
  }

  categoryLabel(category: ExperienceCategory): string {
    return this.categoryLabels[category];
  }

  crowdLabel(level: CrowdLevel): string {
    return this.crowdLabels[level];
  }

  priceLabel(price: number): string {
    if (price === 0) return $localize`:@@priceFree:Free`;
    return this.currencyFormatter.format(price);
  }

  walkingLabel(miles: number): string {
    return this.distanceFormatter.format(miles);
  }

  reviewLabel(count: number): string {
    return count === 1
      ? $localize`:@@thoughtfulReviewsOne:1 thoughtful review`
      : $localize`:@@thoughtfulReviewsMany:${count}:count: thoughtful reviews`;
  }

  priceQualifier(price: number): string {
    return price === 0
      ? $localize`:@@noReservationNeeded:No reservation needed`
      : $localize`:@@perGuest:per guest`;
  }

  selectionLabel(id: string): string {
    return this.planner.isSelected(id)
      ? $localize`:@@detailAddedToDay:✓ Added to your day`
      : $localize`:@@detailAddToDay:+ Add to your day`;
  }
}
