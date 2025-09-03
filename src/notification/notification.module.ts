import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { DiscordModule } from '../discord/discord.module';
import { StoreModule } from '../store/store.module';
import { UserModule } from '../user/user.module';

@Module({
  imports: [DiscordModule, StoreModule, UserModule],
  providers: [NotificationService],
})
export class NotificationModule {}
