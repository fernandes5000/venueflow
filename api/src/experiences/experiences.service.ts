import { Injectable, NotFoundException } from '@nestjs/common';

import { EXPERIENCES } from './experience.data';
import { Experience } from './experience.model';
import { ListExperiencesQuery } from './dto/list-experiences.query';
import { localizeExperience } from './experience.translations';
import { normalizeLocale, SupportedLocale } from '../i18n/locale';

@Injectable()
export class ExperiencesService {
  findAll(query: ListExperiencesQuery = {}): readonly Experience[] {
    const search = query.search?.trim().toLocaleLowerCase();
    const locale = normalizeLocale(query.locale);
    return EXPERIENCES.map((experience) => localizeExperience(experience, locale)).filter((experience) => {
      const matchesCategory = !query.category || experience.category === query.category;
      const haystack = [experience.title, experience.description, experience.area, ...experience.tags]
        .join(' ')
        .toLocaleLowerCase();
      return matchesCategory && (!search || haystack.includes(search));
    });
  }

  findOne(id: string, locale: SupportedLocale = 'en-US'): Experience {
    const experience = EXPERIENCES.find((item) => item.id === id);
    if (!experience) throw new NotFoundException(`Experience "${id}" was not found.`);
    return localizeExperience(experience, locale);
  }

  findMany(ids: readonly string[], locale: SupportedLocale = 'en-US'): readonly Experience[] {
    return ids.map((id) => this.findOne(id, locale));
  }
}
