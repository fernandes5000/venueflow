import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';

import { ExperiencesModule } from './experiences/experiences.module';
import { HealthController } from './health.controller';
import { PlannerModule } from './planner/planner.module';

@Module({
  imports: [
    CacheModule.register({
      isGlobal: true,
      ttl: 60_000,
      max: 200,
    }),
    ExperiencesModule,
    PlannerModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
