import { CacheInterceptor, CacheTTL } from '@nestjs/cache-manager';
import { Controller, Get, Param, Query, UseInterceptors } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';

import { ListExperiencesQuery } from './dto/list-experiences.query';
import { ExperienceLocaleQuery } from './dto/experience-locale.query';
import { ExperiencesService } from './experiences.service';
import { normalizeLocale } from '../i18n/locale';

@ApiTags('experiences')
@Controller('experiences')
@UseInterceptors(CacheInterceptor)
@CacheTTL(60_000)
export class ExperiencesController {
  constructor(private readonly experiences: ExperiencesService) {}

  @Get()
  @ApiOkResponse({ description: 'A filtered list of curated experiences.' })
  findAll(@Query() query: ListExperiencesQuery) {
    return this.experiences.findAll(query);
  }

  @Get(':id')
  @ApiOkResponse({ description: 'One curated experience.' })
  @ApiNotFoundResponse({ description: 'No experience exists for this id.' })
  findOne(@Param('id') id: string, @Query() query: ExperienceLocaleQuery) {
    return this.experiences.findOne(id, normalizeLocale(query.locale));
  }
}
