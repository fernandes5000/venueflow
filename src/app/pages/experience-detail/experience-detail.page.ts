import { Component, computed, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, switchMap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

import { EXPERIENCE_FALLBACK } from '../../core/data/experience-fallback';
import { ExperienceApiService } from '../../core/services/experience-api.service';
import { PlannerStore } from '../../core/services/planner.store';

@Component({
  selector: 'app-experience-detail-page',
  imports: [RouterLink],
  templateUrl: './experience-detail.page.html',
})
export class ExperienceDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ExperienceApiService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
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
    return remaining ? `${hours} hr ${remaining} min` : `${hours} hr`;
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
}
