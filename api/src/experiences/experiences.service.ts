import { Injectable, NotFoundException } from '@nestjs/common';

import { EXPERIENCES } from './experience.data';
import { Experience } from './experience.model';
import { ListExperiencesQuery } from './dto/list-experiences.query';

@Injectable()
export class ExperiencesService {
  findAll(query: ListExperiencesQuery = {}): readonly Experience[] {
    const search = query.search?.trim().toLocaleLowerCase();
    return EXPERIENCES.filter((experience) => {
      const matchesCategory = !query.category || experience.category === query.category;
      const haystack = [experience.title, experience.description, experience.area, ...experience.tags]
        .join(' ')
        .toLocaleLowerCase();
      return matchesCategory && (!search || haystack.includes(search));
    });
  }

  findOne(id: string): Experience {
    const experience = EXPERIENCES.find((item) => item.id === id);
    if (!experience) throw new NotFoundException(`Experience "${id}" was not found.`);
    return experience;
  }

  findMany(ids: readonly string[]): readonly Experience[] {
    return ids.map((id) => this.findOne(id));
  }
}
