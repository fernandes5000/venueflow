import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

import { EXPERIENCE_CATEGORIES, ExperienceCategory } from '../experience.model';

export class ListExperiencesQuery {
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
