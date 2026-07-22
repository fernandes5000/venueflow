import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

import { EXPERIENCE_CATEGORIES, ExperienceCategory } from '../experience.model';
import { SUPPORTED_LOCALES, SupportedLocale } from '../../i18n/locale';

export class ListExperiencesQuery {
  @ApiPropertyOptional({ enum: SUPPORTED_LOCALES, default: 'en-US' })
  @IsOptional()
  @IsEnum(SUPPORTED_LOCALES)
  locale?: SupportedLocale;

  @ApiPropertyOptional({ enum: EXPERIENCE_CATEGORIES })
  @IsOptional()
  @IsEnum(EXPERIENCE_CATEGORIES)
  category?: ExperienceCategory;

  @ApiPropertyOptional({ example: 'Winter Park' })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  search?: string;
}
