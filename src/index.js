import 'dotenv/config';
import {
  ChannelType,
  Client,
  EmbedBuilder,
  GatewayIntentBits,
  PermissionFlagsBits
} from 'discord.js';
import { getGuildChannel, setGuildChannel } from './configStore.js';
import { getUpcomingUfcCards } from './ufcService.js';

const token = process.env.DISCORD_TOKEN;

if (!token) {
  throw new Error('Falta DISCORD_TOKEN en variables de entorno.');
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

function buildCardsEmbed(cards) {
  const embed = new EmbedBuilder()
    .setTitle('Próximas carteleras reales de UFC')
    .setColor(0xd20a0a)
    .setTimestamp(new Date())
    .setFooter({ text: 'Fuente: TheSportsDB (liga UFC)' });

  cards.forEach((card, index) => {
    embed.addFields({
      name: `${index + 1}. ${card.title}`,
      value: [
        `📅 **Fecha (UTC):** ${card.dateLabel}`,
        `📍 **Lugar:** ${card.venue}, ${card.city}, ${card.country}`,
        `🔗 [Más info](${card.detailsUrl})`
      ].join('\n')
    });

    if (index === 0 && card.thumb) {
      embed.setImage(card.thumb);
    }
  });

  return embed;
}

async function postCardsToChannel(channel) {
  const cards = await getUpcomingUfcCards(3);

  if (cards.length === 0) {
    await channel.send('No encontré eventos UFC próximos en este momento.');
    return;
  }

  const embed = buildCardsEmbed(cards);
  await channel.send({ embeds: [embed] });
}

client.once('ready', () => {
  console.log(`Bot conectado como ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) {
    return;
  }

  if (interaction.commandName === 'set-canal') {
    const channel = interaction.options.getChannel('canal', true);

    if (channel.type !== ChannelType.GuildText) {
      await interaction.reply({
        content: 'Selecciona un canal de texto del servidor.',
        ephemeral: true
      });
      return;
    }

    setGuildChannel(interaction.guildId, channel.id);
    await interaction.reply({
      content: `Canal configurado: ${channel}.`,
      ephemeral: true
    });
    return;
  }

  if (interaction.commandName === 'post-cartelera') {
    const configuredChannelId = getGuildChannel(interaction.guildId);

    if (!configuredChannelId) {
      await interaction.reply({
        content: 'Primero usa /set-canal para elegir en qué canal publicar.',
        ephemeral: true
      });
      return;
    }

    const targetChannel = await interaction.guild.channels.fetch(configuredChannelId);

    if (!targetChannel || targetChannel.type !== ChannelType.GuildText) {
      await interaction.reply({
        content: 'El canal configurado ya no existe o no es de texto. Configúralo de nuevo con /set-canal.',
        ephemeral: true
      });
      return;
    }

    await interaction.reply({
      content: `Publicando cartelera en ${targetChannel}...`,
      ephemeral: true
    });

    try {
      await postCardsToChannel(targetChannel);
    } catch (error) {
      console.error(error);
      await interaction.followUp({
        content: 'No pude obtener la cartelera UFC ahora mismo. Intenta de nuevo luego.',
        ephemeral: true
      });
    }
  }
});

client.login(token);
