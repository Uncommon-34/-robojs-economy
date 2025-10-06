import { Flashcore, getState, setState } from "robo.js";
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
    const sball = await Flashcore.get<number>(`${interaction.guild.id}-Starting`)
    const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`)
    const key = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
    const currentBalance = (await Flashcore.get<number>(key)) ?? sball as number;


    embed.setTitle(`${interaction.user.displayName}'s Balance`)
        .setColor(`Grey`)
        .addFields(
            { name: 'Your Balance:', value: `${sign}${currentBalance}` },
        )
        .setTimestamp()
    
        return ({ embeds: [embed] })
    }