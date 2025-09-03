import { Injectable } from '@nestjs/common';
import { DiscordService } from './discord.service';
import { ValorantService } from '../valorant/valorant.service';
import { UserService } from '../user/user.service';
import { StoreService } from '../store/store.service';
import { EmbedBuilder } from 'discord.js';

@Injectable()
export class DiscordGateway {
  constructor(
    private discordService: DiscordService,
    private valorantService: ValorantService,
    private userService: UserService,
    private storeService: StoreService,
  ) {}

  async handleLoginCommand(interaction: any) {
    try {
      await this.userService.ensureUser(interaction.user.id);
      const embed = new EmbedBuilder()
        .setTitle('Linked Successfully')
        .setDescription(
          'Your Discord account is now linked for store checks and notifications.',
        )
        .setColor('#00ff00')
        .setTimestamp();
      await interaction.reply({ embeds: [embed], ephemeral: true });
    } catch (error) {
      const embed = new EmbedBuilder()
        .setTitle('Link Failed')
        .setDescription('Could not link your account. Try again later.')
        .setColor('#ff0000')
        .setTimestamp();
      await interaction.reply({ embeds: [embed], ephemeral: true });
    }
  }

  async handleStoreCommand(interaction: any) {
    try {
      const userId = interaction.user.id;
      const user = await this.userService.getUser(userId);

      if (!user) {
        await interaction.reply({
          content: 'Please login first using `/login` command.',
          ephemeral: true,
        });
        return;
      }

      const store = await this.storeService.getUserStore(userId);

      if (!store || store.length === 0) {
        await interaction.reply({
          content: 'No items found in your store.',
          ephemeral: true,
        });
        return;
      }

      const embed = new EmbedBuilder()
        .setTitle('Your Valorant Store')
        .setDescription('Here are the items currently available:')
        .setColor('#0099ff')
        .setTimestamp();

      store.forEach((item, index) => {
        embed.addFields({
          name: `${index + 1}. ${item.name}`,
          value: `Type: ${item.type}\nPrice: ${item.price} VP`,
          inline: true,
        });
      });

      await interaction.reply({ embeds: [embed], ephemeral: true });
    } catch (error) {
      await interaction.reply({
        content: 'Failed to fetch store information.',
        ephemeral: true,
      });
    }
  }

  async handleFavoritesCommand(interaction: any) {
    const subcommand = interaction.options.getSubcommand();

    try {
      const userId = interaction.user.id;
      const user = await this.userService.getUser(userId);

      if (!user) {
        await interaction.reply({
          content: 'Please login first using `/login` command.',
          ephemeral: true,
        });
        return;
      }

      switch (subcommand) {
        case 'add':
          const skinName = interaction.options.getString('skin_name');
          await this.storeService.addFavoriteSkin(userId, skinName);
          await interaction.reply({
            content: `Added ${skinName} to your favorites!`,
            ephemeral: true,
          });
          break;

        case 'remove':
          const skinToRemove = interaction.options.getString('skin_name');
          await this.storeService.removeFavoriteSkin(userId, skinToRemove);
          await interaction.reply({
            content: `Removed ${skinToRemove} from your favorites.`,
            ephemeral: true,
          });
          break;

        case 'list':
          const favorites = await this.storeService.getFavoriteSkins(userId);
          if (favorites.length === 0) {
            await interaction.reply({
              content: 'You have no favorite skins yet.',
              ephemeral: true,
            });
            return;
          }

          const embed = new EmbedBuilder()
            .setTitle('Your Favorite Skins')
            .setDescription('Here are your favorite skins:')
            .setColor('#ff9900')
            .setTimestamp();

          favorites.forEach((skin, index) => {
            embed.addFields({
              name: `${index + 1}. ${skin.name}`,
              value: `Type: ${skin.type}`,
              inline: true,
            });
          });

          await interaction.reply({
            embeds: [embed],
            ephemeral: true,
          });
          break;
      }
    } catch (error) {
      await interaction.reply({
        content: 'An error occurred while processing your request.',
        ephemeral: true,
      });
    }
  }
}
