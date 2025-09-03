# Valorant Discord Bot Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- pnpm package manager
- Discord account with server permissions

## Step 1: Create Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name (e.g., "Valorant Store Bot")
3. Go to the "Bot" section in the left sidebar
4. Click "Add Bot"
5. Under "Privileged Gateway Intents", enable:
    - MESSAGE CONTENT INTENT
    - SERVER MEMBERS INTENT
6. Copy the bot token (you'll need this later)

## Step 2: Get Discord Server ID

1. In Discord, go to User Settings > Advanced
2. Enable "Developer Mode"
3. Right-click on your server name and select "Copy Server ID"

## Step 3: Configure Environment

1. Copy `env.example` to `.env`
2. Fill in the values:
    ```
    DISCORD_BOT_TOKEN=your_bot_token_from_step_1
    DISCORD_CLIENT_ID=your_application_id_from_discord_portal
    DISCORD_GUILD_ID=your_server_id_from_step_2
    VALORANT_API_BASE_URL=https://valorant-api.com/v1
    ```

## Step 4: Invite Bot to Server

1. Go to Discord Developer Portal > OAuth2 > URL Generator
2. Select scopes: `bot` and `applications.commands`
3. Select bot permissions:
    - Send Messages
    - Use Slash Commands
    - Read Message History
    - Embed Links
4. Copy the generated URL and open it in your browser
5. Select your server and authorize the bot

## Step 5: Install Dependencies

```bash
pnpm install
```

## Step 6: Start the Bot

### Development Mode

```bash
pnpm run start:dev
```

### Production Mode

```bash
pnpm run build
pnpm run start:prod
```

## Step 7: Test Commands

Once the bot is running, test these commands in your Discord server:

- `/login <username> <password>` - Link your Valorant account
- `/store` - Check your current Valorant store
- `/favorites add <skin_name>` - Add a skin to favorites
- `/favorites remove <skin_name>` - Remove a skin from favorites
- `/favorites list` - List all your favorite skins

## Troubleshooting

### Bot Not Responding

- Check if the bot token is correct
- Ensure the bot has the required permissions
- Verify the bot is online in your server

### Commands Not Working

- Make sure you enabled "applications.commands" scope
- Check if the bot has "Use Slash Commands" permission
- Commands may take up to 1 hour to appear globally

### Database Errors

- The bot will automatically create a SQLite database
- Ensure the bot has write permissions in the project directory

## Security Notes

- Never share your bot token publicly
- The bot stores Valorant credentials locally (consider encryption for production)
- All sensitive operations are ephemeral (only visible to the command user)

## Next Steps

- Customize the bot's responses and embeds
- Add more Valorant API endpoints
- Implement additional notification features
- Set up automated deployment
