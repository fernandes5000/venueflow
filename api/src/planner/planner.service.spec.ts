import { ExperiencesService } from '../experiences/experiences.service';
import { PlannerService } from './planner.service';

describe('PlannerService', () => {
  const service = new PlannerService(new ExperiencesService());

  it('groups stops by area and returns a transparent summary', () => {
    const plan = service.optimize({
      experienceIds: ['winter-park-waterways', 'celebration-lakeside-loop'],
    });

    expect(plan.strategy).toBe('area-first');
    expect(plan.orderedStops.map((stop) => stop.area)).toEqual(['Celebration', 'Winter Park']);
    expect(plan.summary).toEqual({ durationMinutes: 150, totalPrice: 18, walkingMiles: 2.5 });
  });

  it('keeps optimized stop content in the requested locale', () => {
    const plan = service.optimize({
      experienceIds: ['celebration-lakeside-loop'],
      locale: 'pt-BR',
    });

    expect(plan.orderedStops[0].title).toBe('Circuito à Beira do Lago de Celebration');
  });
});
