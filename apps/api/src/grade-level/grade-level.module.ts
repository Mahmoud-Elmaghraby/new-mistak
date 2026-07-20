import { Module } from '@nestjs/common';
import { GradeLevelService } from './grade-level.service';
import { GradeLevelController } from './grade-level.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [GradeLevelController],
  providers: [GradeLevelService],
})
export class GradeLevelModule {}
