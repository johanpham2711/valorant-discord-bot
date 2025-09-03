import { Module } from '@nestjs/common';
import { ValorantService } from './valorant.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  providers: [ValorantService],
  exports: [ValorantService],
})
export class ValorantModule {}
