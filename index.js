// Keep-alive web server for Render
const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("Killjoy bot is running!"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`? Keep-alive server listening on port ${PORT}`);
});
require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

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

client.login(process.env.DISCORD_TOKEN);
