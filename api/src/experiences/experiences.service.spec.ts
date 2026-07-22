import { NotFoundException } from '@nestjs/common';

import { ExperiencesService } from './experiences.service';

describe('ExperiencesService', () => {
  const service = new ExperiencesService();

  it('filters experiences by category', () => {
    const results = service.findAll({ category: 'Food' });
    expect(results).toHaveLength(2);
    expect(results.every((item) => item.category === 'Food')).toBe(true);
  });

  it('searches across area and tags without case sensitivity', () => {
    const results = service.findAll({ search: 'winter PARK' });
    expect(results.map((item) => item.id)).toEqual([
      'winter-park-waterways',
      'morse-art-and-mornings',
    ]);
  });

  it('returns a stable experience by id', () => {
    expect(service.findOne('celebration-lakeside-loop').area).toBe('Celebration');
  });

  it('localizes experience content before applying search', () => {
    const results = service.findAll({ locale: 'es', search: 'cipreses' });

    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({
      id: 'winter-park-waterways',
      title: 'Canales de Winter Park',
    });
  });

  it('returns Brazilian Portuguese content for detail requests', () => {
    expect(service.findOne('wekiva-springs-paddle', 'pt-BR').description).toContain(
      'vida selvagem nativa',
    );
  });

  it('rejects unknown ids', () => {
    expect(() => service.findOne('not-real')).toThrow(NotFoundException);
  });
});
