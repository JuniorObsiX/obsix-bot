const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

const TOKEN = process.env.TOKEN;

const PREFIX = ";";
const BANNED_ROLE_NAME = "Banni";
const ADMIN_ROLE_NAME = "Administrateur";

function findMember(guild, name) {
  return guild.members.cache.find(m =>
    m.user.username.toLowerCase() === name.toLowerCase()
  );
}

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const command = args[0];
  const targetName = args[1];

  if (!targetName) return message.reply("❌ utilisateur manquant");

  const member = findMember(message.guild, targetName);
  if (!member) return message.reply("❌ introuvable");

  const bannedRole = message.guild.roles.cache.find(r => r.name === BANNED_ROLE_NAME);
  const adminRole = message.guild.roles.cache.find(r => r.name === ADMIN_ROLE_NAME);

  if (!bannedRole || !adminRole) return message.reply("❌ rôles manquants");

  // protection admin
  if (member.roles.cache.has(adminRole.id)) {
    return message.reply("⛔ impossible : admin protégé");
  }

  if (command === "ban") {
    await member.roles.add(bannedRole);
    message.channel.send(`🔨 ${member.user.username} banni`);
  }

  if (command === "unban") {
    await member.roles.remove(bannedRole);
    message.channel.send(`✅ ${member.user.username} unban`);
  }
});

client.login(TOKEN);
