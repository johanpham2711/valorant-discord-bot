import { Module } from '@nestjs/common';
import { DiscordService } from './discord.service';
import { DiscordGateway } from './discord.gateway';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  providers: [DiscordService, DiscordGateway],
  exports: [DiscordService],
})
export class DiscordModule {}
