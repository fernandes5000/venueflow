import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayMinSize, IsArray, IsEnum, IsOptional, IsString } from 'class-validator';

import { SUPPORTED_LOCALES, SupportedLocale } from '../../i18n/locale';

export class OptimizePlanDto {
  @ApiPropertyOptional({ enum: SUPPORTED_LOCALES, default: 'en-US' })
  @IsOptional()
  @IsEnum(SUPPORTED_LOCALES)
  locale?: SupportedLocale;

  @ApiProperty({
    type: [String],
    example: ['celebration-lakeside-loop', 'thornton-park-twilight'],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(8)
  @IsString({ each: true })
  experienceIds!: string[];
}
