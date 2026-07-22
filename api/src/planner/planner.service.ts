import { Injectable } from '@nestjs/common';

import { ExperiencesService } from '../experiences/experiences.service';
import { OptimizePlanDto } from './dto/optimize-plan.dto';

@Injectable()
export class PlannerService {
  constructor(private readonly experiences: ExperiencesService) {}

  optimize(input: OptimizePlanDto) {
    const orderedStops = [...this.experiences.findMany(input.experienceIds, input.locale)].sort((left, right) =>
      left.area.localeCompare(right.area),
    );

    return {
      strategy: 'area-first',
      orderedStops: orderedStops.map(({ id, title, area, nextSlot }) => ({ id, title, area, nextSlot })),
      summary: orderedStops.reduce(
        (summary, experience) => ({
          durationMinutes: summary.durationMinutes + experience.durationMinutes,
          totalPrice: summary.totalPrice + experience.price,
          walkingMiles: Number((summary.walkingMiles + experience.walkingMiles).toFixed(1)),
        }),
        { durationMinutes: 0, totalPrice: 0, walkingMiles: 0 },
      ),
    };
  }
}
