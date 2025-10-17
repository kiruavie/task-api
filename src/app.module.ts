import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { TaskModule } from './task/task.module';

@Module({
  imports: [TaskModule],
  providers: [PrismaService],
})
export class AppModule {}
