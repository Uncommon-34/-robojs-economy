import { Flashcore } from "robo.js";
import { ChatInputCommandInteraction, EmbedBuilder, GuildMember, embedLength } from "discord.js";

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
    const embed = new EmbedBuilder;
    const member = interaction.member as GuildMember
    const MRole = await Flashcore.get(`${interaction.guild.id}-Roles-Member`);
    if (MRole !== `0`) {
        if (member.roles.cache.some(role => role.name === MRole)) {
            embed.setColor(`Red`)
                .setDescription(`Your not a Economy Member get the @${MRole} role to use the economy`)
                .setTimestamp()

            return ({ embeds: [embed], ephemeral: true });
        }
    }

    const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)

    const user1 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-1`)
    const amount1 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-1`)

    const user2 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-2`)
    const amount2 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-2`)

    const user3 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-3`)
    const amount3 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-3`)

    const user4 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-4`)
    const amount4 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-4`)

    const user5 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-5`)
    const amount5 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-5`)

    const user6 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-6`)
    const amount6 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-6`)

    const user7 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-7`)
    const amount7 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-7`)

    const user8 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-8`)
    const amount8 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-8`)

    const user9 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-9`)
    const amount9 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-9`)

    const user10 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-10`)
    const amount10 = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-10`)

    embed.setColor(`Green`)
        .setTitle(`Leaderboard - Top 10`)
        .setDescription(`10th - ${user10} - ${sign}${amount10}
        9th - ${user9} - ${sign}${amount9}
        8th - ${user8} - ${sign}${amount8}
        7th - ${user7} - ${sign}${amount7}
        6th - ${user6} - ${sign}${amount6}
        5th - ${user5} - ${sign}${amount5}
        4th - ${user4} - ${sign}${amount4}
        3rd - ${user3} - ${sign}${amount3}
        2nd - ${user2} - ${sign}${amount2}
        1st - ${user1} - ${sign}${amount1}`)
        .addFields({ name: '\u200B', value: 'do /balance to refresh your spot on the list' },)
        .setTimestamp()

    return ({ embeds: [embed] })
}