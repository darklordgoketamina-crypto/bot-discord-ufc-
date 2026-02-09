import 'dotenv/config';
import { REST, Routes, SlashCommandBuilder, PermissionFlagsBits, ChannelType } from 'discord.js';

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;

if (!token || !clientId || !guildId) {
  throw new Error('Debes definir DISCORD_TOKEN, DISCORD_CLIENT_ID y DISCORD_GUILD_ID en .env');
}

const commands = [
  new SlashCommandBuilder()
    .setName('set-canal')
    .setDescription('Configura el canal donde el bot publicará carteleras UFC')
    .addChannelOption((option) =>
      option
        .setName('canal')
        .setDescription('Canal de texto destino')
        .setRequired(true)
        .addChannelTypes(ChannelType.GuildText)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  new SlashCommandBuilder()
    .setName('post-cartelera')
    .setDescription('Publica las próximas carteleras reales de UFC en el canal configurado')
].map((command) => command.toJSON());

const rest = new REST({ version: '10' }).setToken(token);

await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
console.log('Comandos slash desplegados correctamente.');
