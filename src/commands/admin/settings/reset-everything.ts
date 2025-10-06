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
    // are you eco admin
    const member = interaction.member as GuildMember
    if (member.permissions.has(`Administrator`)) {

        embed.setColor(`Red`)
            .setTitle(`Are you sure you want to reset the economy`)
            .setDescription(`doing this will mean you lose all items in the shop and everyones balances`)
            .setTimestamp()

        const confirm = new ButtonBuilder()
            .setCustomId('economyreset')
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