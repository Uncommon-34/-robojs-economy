import { Flashcore, client } from "robo.js";
import { CommandInteraction, EmbedBuilder, GuildMember } from "discord.js";


export const config = {
    description: "Transfer funds from this factions balance to a singal user",
    options: [
        {
            name: "amount",
            description: "The amount you want to tranfer",
            type: "integer",
            required: true,
        },
        {
            name: "member",
            description: "The member you want to transfer to",
            type: "user",
            required: true,
        },
    ],
};

export default async (interaction: CommandInteraction) => {
    const guild = interaction.guild;
    if (!guild || !client.user) return;
    const setup = await Flashcore.get(`${interaction.guild.id}-setup`)
    if (setup === 0) {
        return
    }
    // are you eco admin
    const embed = new EmbedBuilder;
    const member3 = interaction.member as GuildMember
    const MRole = await Flashcore.get(`${interaction.guild.id}-Roles-Member`);
    if (MRole !== `0`) {
        if (member3.roles.cache.some(role => role.name === MRole)) {
            embed.setColor(`Red`)
                .setDescription(`Your not a Economy Member get the @${MRole} role to use the economy`)
                .setTimestamp()

            return ({ embeds: [embed], ephemeral: true });
        }
    }
    
    //if ends in 2 it is the recipent of the transfer
    const amount = interaction.options.get("amount")?.value as number;
    const member = (interaction.options.get("member") ?? interaction.member) as GuildMember;;
    const sball = await Flashcore.get<number>(`${interaction.guild.id}-Starting`)
    const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`)
    const key = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
    const key2 = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
    const currentBalance = (await Flashcore.get<number>(key)) ?? sball as number;
    const currentBalance2 = (await Flashcore.get<number>(key2)) ?? sball as number;
    const newBalance2 = currentBalance2 + amount;
    const amounttakeaway = currentBalance - amount;
    const member2 = interaction.member as GuildMember;
    const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)


    if (currentBalance >= amount) {

        Flashcore.set(key, amounttakeaway)
        Flashcore.set(key2, newBalance2)

        embed.setColor(`Green`)
            .setTitle('Sucsessful Transfer')
            .setThumbnail(`${member.user.displayAvatarURL()}`)
            .addFields(
                //senders balance before
                { name: `${member2.displayName}'s before balance`, value: `${sign}${currentBalance}`, inline: true },
                //senders balance after
                { name: `${member2.displayName}'s after balance:`, value: `${sign}${amounttakeaway}`, inline: true },
                { name: '\u200B', value: '\u200B' },
                //recived balance before 
                { name: `${member.displayName}'s balance before:`, value: `${sign}${currentBalance2}`, inline: true },
                //recived blance before
                { name: `${member.displayName}'s balance after:`, value: `${sign}${newBalance2}`, inline: true },
            )
            .setTimestamp()


        return ({ embeds: [embed] });
    } else {
        return { content: `You do not have sufficient funds to transfer ${sign}${amount} to ${member.displayName}`, ephemeral: true }
    }

}
