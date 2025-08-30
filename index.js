require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

// Create client with intents
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once("ready", () => {
    console.log(`? Logged in as ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
    if (message.author.bot) return;

    if (message.content === "!ping") {
        message.reply("Stop PINGING me! ??");
    }
});

// Login with token from .env file
client.login(process.env.DISCORD_TOKEN);
