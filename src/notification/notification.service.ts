import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { DiscordService } from '../discord/discord.service';
import { StoreService } from '../store/store.service';
import { UserService } from '../user/user.service';
import { EmbedBuilder } from 'discord.js';

@Injectable()
export class NotificationService {
  constructor(
    private discordService: DiscordService,
    private storeService: StoreService,
    private userService: UserService,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async checkStoreUpdates() {
    console.log('Checking store updates...');

    const users = await this.userService.getAllActiveUsers();

    for (const user of users) {
      try {
        await this.storeService.updateUserStore(user.discordId);
        await this.checkFavoriteSkins(user.discordId);
      } catch (error) {
        console.error(
          `Error updating store for user ${user.discordId}:`,
          error,
        );
      }
    }
  }

  private async checkFavoriteSkins(userId: string) {
    const favoriteSkinsInStore =
      await this.storeService.checkFavoriteSkinsInStore(userId);

    if (favoriteSkinsInStore.length > 0) {
      const embed = new EmbedBuilder()
        .setTitle('🎉 Favorite Skin Alert!')
        .setDescription(
          'One or more of your favorite skins are now available in the store!',
        )
        .setColor('#00ff00')
        .setTimestamp();

      favoriteSkinsInStore.forEach((item) => {
        embed.addFields({
          name: item.name,
          value: `Type: ${item.type}\nPrice: ${item.price} VP`,
          inline: true,
        });
      });

      await this.discordService.sendNotification(
        userId,
        'Your favorite skins are available!',
        embed,
      );
    }
  }
}
