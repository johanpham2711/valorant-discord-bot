import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  Client,
  GatewayIntentBits,
  Collection,
  EmbedBuilder,
} from 'discord.js';

@Injectable()
export class DiscordService implements OnModuleInit {
  private client: Client;
  private commands: Collection<string, any>;

  constructor(private configService: ConfigService) {
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
      ],
    });
    this.commands = new Collection();
  }

  async onModuleInit() {
    await this.initializeBot();
  }

  private async initializeBot() {
    const token = this.configService.get<string>('DISCORD_BOT_TOKEN');

    if (!token) {
      throw new Error('Discord bot token not found');
    }

    this.client.once('ready', () => {
      console.log(`Bot is ready! Logged in as ${this.client.user?.tag}`);
    });

    this.client.on('interactionCreate', async (interaction) => {
      if (!interaction.isCommand()) return;

      const command = this.commands.get(interaction.commandName);
      if (!command) return;

      try {
        await command.execute(interaction);
      } catch (error) {
        console.error(error);
        await interaction.reply({
          content: 'There was an error while executing this command!',
          ephemeral: true,
        });
      }
    });

    await this.client.login(token);
    await this.registerCommands();
  }

  private async registerCommands() {
    const commands = [
      {
        name: 'login',
        description: 'Link your Discord account for store checks',
      },
      {
        name: 'store',
        description: 'Check your Valorant store',
      },
      {
        name: 'favorites',
        description: 'Manage your favorite skins',
        options: [
          {
            name: 'add',
            description: 'Add a skin to favorites',
            type: 1,
            options: [
              {
                name: 'skin_name',
                description: 'Name of the skin to add',
                type: 3,
                required: true,
              },
            ],
          },
          {
            name: 'remove',
            description: 'Remove a skin from favorites',
            type: 1,
            options: [
              {
                name: 'skin_name',
                description: 'Name of the skin to remove',
                type: 3,
                required: true,
              },
            ],
          },
          {
            name: 'list',
            description: 'List all favorite skins',
            type: 1,
          },
        ],
      },
    ];

    try {
      const guildId = this.configService.get<string>('DISCORD_GUILD_ID');
      if (guildId) {
        const guild = this.client.guilds.cache.get(guildId);
        if (guild) {
          await guild.commands.set(commands);
          console.log('Commands registered for guild');
        }
      }
    } catch (error) {
      console.error('Error registering commands:', error);
    }
  }

  getClient(): Client {
    return this.client;
  }

  async sendNotification(
    channelId: string,
    message: string,
    embed?: EmbedBuilder,
  ) {
    try {
      const channel = await this.client.channels.fetch(channelId);
      if (channel?.isTextBased() && 'send' in channel) {
        if (embed) {
          await (channel as any).send({
            content: message,
            embeds: [embed],
          });
        } else {
          await (channel as any).send(message);
        }
      }
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  }
}
