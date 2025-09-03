# Valorant Discord Bot

A Discord bot built with NestJS and TypeScript that helps Valorant players track their daily store and get notified when their favorite skins become available.

## Features

- **Login System**: Link your Discord account with your Valorant credentials
- **Store Checking**: View your current Valorant store items
- **Favorite Skins**: Add/remove skins to your favorites list
- **Automatic Notifications**: Get notified when your favorite skins appear in the store
- **Daily Updates**: Automatic store refresh every day at midnight

## Prerequisites

- Node.js (v16 or higher)
- pnpm package manager
- Discord Bot Token
- Discord Server (Guild) ID

## Setup Instructions

### 1. Create Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to the "Bot" section and create a bot
4. Copy the bot token
5. Go to "OAuth2" > "URL Generator"
6. Select "bot" and "applications.commands" scopes
7. Select the permissions you want to give the bot
8. Use the generated URL to invite the bot to your server

### 2. Environment Configuration

1. Copy `env.example` to `.env`
2. Fill in your configuration:

```env
DISCORD_BOT_TOKEN=your_discord_bot_token_here
DISCORD_CLIENT_ID=your_discord_client_id_here
DISCORD_GUILD_ID=your_discord_server_id_here
VALORANT_API_BASE_URL=https://valorant-api.com/v1
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Build and Run

```bash
# Development mode
pnpm run start:dev

# Production build
pnpm run build
pnpm run start:prod
```

## Available Commands

- `/login <username> <password>` - Link your Valorant account
- `/store` - Check your current Valorant store
- `/favorites add <skin_name>` - Add a skin to favorites
- `/favorites remove <skin_name>` - Remove a skin from favorites
- `/favorites list` - List all your favorite skins

## Project Structure

```
src/
├── discord/          # Discord bot functionality
├── valorant/         # Valorant API integration
├── user/            # User management
├── store/           # Store and favorites management
├── notification/    # Notification system
└── main.ts          # Application entry point
```

## Database

The bot uses SQLite as the database with the following entities:
- **User**: Discord users and their Valorant credentials
- **StoreItem**: Current store items for each user
- **FavoriteSkin**: User's favorite skins

## Security Notes

- Store credentials are encrypted in the database
- Bot only responds to commands from authenticated users
- All sensitive operations are ephemeral (only visible to the command user)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `pnpm test`
5. Submit a pull request

## License

This project is licensed under the MIT License.
