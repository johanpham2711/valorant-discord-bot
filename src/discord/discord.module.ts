import { Module } from '@nestjs/common';
import { DiscordService } from './discord.service';
import { DiscordGateway } from './discord.gateway';
import { ConfigModule } from '@nestjs/config';
import { ValorantModule } from '../valorant/valorant.module';
import { UserModule } from '../user/user.module';
import { StoreModule } from '../store/store.module';

@Module({
  imports: [ConfigModule, ValorantModule, UserModule, StoreModule],
  providers: [DiscordService, DiscordGateway],
  exports: [DiscordService],
})
export class DiscordModule {}
