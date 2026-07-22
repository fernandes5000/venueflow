import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';

import { SUPPORTED_LOCALES, SupportedLocale } from '../../i18n/locale';

export class ExperienceLocaleQuery {
  @ApiPropertyOptional({ enum: SUPPORTED_LOCALES, default: 'en-US' })
  @IsOptional()
  @IsEnum(SUPPORTED_LOCALES)
  locale?: SupportedLocale;
}
