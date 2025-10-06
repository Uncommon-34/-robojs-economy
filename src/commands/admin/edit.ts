import { Flashcore, client, logger, } from "robo.js";
import { ChannelType, CommandInteraction, EmbedBuilder, GuildMember, } from "discord.js";



export const config = {
    description: "add or remove money from people's balance",
    options: [
        {
            name: "addornot",
            description: "what status do you want to set",
            type: "string",
            required: true,
            choices: [
                {
                    name: "add",
                    value: "+"
                },
                {
                    name: "subtract",
                    value: "-"
                },
                {
                    name: "set",
                    value: "set"
                },
            ]
        },
        {
            name: "amount",
            description: "The amount",
            type: "integer",
            required: true,
        },
        {
            name: "member",
            description: "The member's balance to edit defult is you",
            type: "user",
            required: false,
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
    const embed = new EmbedBuilder
    // are you eco admin
    const member1 = interaction.member as GuildMember
    const ARole = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`);
    if (member1.roles.cache.some(role => role.name === ARole)) {


        const activity = interaction.options.get('addornot')?.value as string;
        const amount = interaction.options.get("amount")?.value as number;
        const member = (interaction.options.get("member") ?? interaction.member) as GuildMember;
        const sball = await Flashcore.get<number>(`${interaction.guild.id}-Starting`)
        const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`)
        const key = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
        const currentBalance = (await Flashcore.get<number>(key)) ?? sball as number;


        if (activity === '+') {

            const newBalance = currentBalance + amount;

            await Flashcore.set(key, newBalance)

            embed.setColor(`Green`)
                .setTitle(`${member.user.username}'s balance has been edited`)
                .addFields(
                    { name: `Balance before:`, value: `$${currentBalance}`, inline: true },
                    { name: `After Balance:`, value: `$${newBalance}`, inline: true },
                    { name: `Amount added:`, value: `$${amount}`, inline: true },
                    { name: `Added by:`, value: `${interaction.user.username}` }
                )
                .setThumbnail(`${member.displayAvatarURL()}`)
                .setTimestamp()

            // `you added $${amount} to ${member}'s balance there new balance is $${newBalance}`

        } else if (activity === '-') {

            const newBalance = currentBalance - amount;

            await Flashcore.set(key, newBalance)

            embed.setColor(`Red`)
                .setTitle(`${member.user.username}'s balance has been edited`)
                .addFields(
                    { name: `Balance before:`, value: `$${currentBalance}`, inline: true },
                    { name: `After Balance:`, value: `$${newBalance}`, inline: true },
                    { name: `Amount Taken Away:`, value: `$${amount}`, inline: true },
                    { name: `Removed by:`, value: `${interaction.user.username}` }
                )
                .setThumbnail(`${member.displayAvatarURL()}`)
                .setTimestamp()

            // `you removed $${amount} from ${member}'s balance there new balance is $${newBalance}`

        } else if (activity === 'set') {


            await Flashcore.set(key, amount)

            embed.setColor(`Greyple`)
                .setTitle(`${member.user.username}'s balance has been edited`)
                .addFields(
                    { name: `Balance before:`, value: `$${currentBalance}`, inline: true },
                    { name: `After Balance:`, value: `$${amount}`, inline: true },
                    { name: `Amount Set To:`, value: `$${amount}`, inline: true },
                    { name: `Set By:`, value: `${interaction.user.username}` }
                )
                .setThumbnail(`${member.displayAvatarURL()}`)
                .setTimestamp()

            //`you set ${member} balance to $${amount}`

        } else {
            return `error no activity selected (${activity})`
        }

        return ({ embeds: [embed] });

    } else {

        embed.setColor(`Red`)
            .setDescription(`Your not a Economy Admin`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });
    }
}
