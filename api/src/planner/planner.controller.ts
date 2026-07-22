import { Body, Controller, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';

import { OptimizePlanDto } from './dto/optimize-plan.dto';
import { PlannerService } from './planner.service';

@ApiTags('planner')
@Controller('planner')
export class PlannerController {
  constructor(private readonly planner: PlannerService) {}

  @Post('optimize')
  @ApiCreatedResponse({ description: 'An area-first route and transparent plan summary.' })
  optimize(@Body() input: OptimizePlanDto) {
    return this.planner.optimize(input);
  }
}
