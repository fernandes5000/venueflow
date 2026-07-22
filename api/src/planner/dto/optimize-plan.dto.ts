import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayMinSize, IsArray, IsString } from 'class-validator';

export class OptimizePlanDto {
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
