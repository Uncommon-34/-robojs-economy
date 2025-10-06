import { Flashcore, client } from "robo.js";
import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChatInputCommandInteraction, EmbedBuilder, GuildMember } from "discord.js";

export const config = {
    description: "claims your daily reward",

};

export default async (interaction: ChatInputCommandInteraction) => {
    const guild = interaction.guild;
    if (!guild || !client.user) return;
    const setup = await Flashcore.get(`${interaction.guild.id}-setup`)
    if (setup === 0) {
        return
    }
    const embed = new EmbedBuilder
    // if shop is disabled
    const STF = await Flashcore.get(`${interaction.guild.id}-shop-TF`)
    if (STF === `flase`) {
        embed.setColor(`Red`)
            .setDescription(`Shop is disable on this server`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });
    };
    // are you eco admin
    const member = interaction.member as GuildMember
    const ARole = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`);
    if (member.roles.cache.some(role => role.name === ARole)) {

        embed.setColor(`Red`)
            .setTitle(`Are you sure you want to reset the shop`)
            .setDescription(`doing this will mean you lose all current items in the shop`)
            .setTimestamp()

        const confirm = new ButtonBuilder()
            .setCustomId('confirmshopreset')
            .setLabel('Confirm Reset')
            .setStyle(ButtonStyle.Danger)


        const row2 = new ActionRowBuilder()
            .addComponents(confirm)

        return ({
            embeds: [embed],
            components: [row2],
            ephemeral: true,
        });

    } else {

        embed.setColor(`Red`)
            .setDescription(`Your not a Economy Admin`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });

    }
}