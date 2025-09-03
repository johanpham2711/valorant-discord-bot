import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { MongooseModule } from '@nestjs/mongoose';
import { DiscordModule } from './discord/discord.module';
import { ValorantModule } from './valorant/valorant.module';
import { UserModule } from './user/user.module';
import { StoreModule } from './store/store.module';
import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/valorant-bot',
    ),
    DiscordModule,
    ValorantModule,
    UserModule,
    StoreModule,
    NotificationModule,
  ],
})
export class AppModule {}
