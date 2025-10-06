import { Flashcore } from "robo.js";
import { ChatInputCommandInteraction, EmbedBuilder, GuildMember } from "discord.js";

export const config = {
    description: "shows your balance!",
};

export default async (interaction: ChatInputCommandInteraction) => {
    if (interaction.guild === null) return;
    const setup = await Flashcore.get(`${interaction.guild.id}-setup`)
    if (setup === 0) {
        return
    }
    // are you eco admin
    const member = interaction.member as GuildMember
    const ARole = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`);
    const embed = new EmbedBuilder
    if (member.roles.cache.some(role => role.name === ARole)) {

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-1`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-1`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-2`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-2`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-3`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-3`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-4`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-4`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-5`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-5`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-6`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-6`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-7`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-7`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-8`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-8`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-9`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-9`, `0`)

        await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-10`, `0`)
        await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-10`, `0`)


        return ({ content: `reset leader bored` })

    } else {

        embed.setColor(`Red`)
            .setDescription(`Your not a Economy Admin`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });

    }
}