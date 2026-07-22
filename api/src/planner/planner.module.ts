import { Module } from '@nestjs/common';

import { ExperiencesModule } from '../experiences/experiences.module';
import { PlannerController } from './planner.controller';
import { PlannerService } from './planner.service';

@Module({
  imports: [ExperiencesModule],
  controllers: [PlannerController],
  providers: [PlannerService],
})
export class PlannerModule {}
