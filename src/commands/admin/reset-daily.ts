import { Flashcore, client, getState, setState } from "robo.js";
import { ChatInputCommandInteraction, EmbedBuilder, GuildMember, Interaction, Options } from "discord.js";

export const config = {
    description: "claims your daily reward",
    options: [
        {
            name: "member",
            description: "The member's balance to edit defult is you",
            type: "user",
            required: false,
        },
    ]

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
    const ARole = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`);
    if (member.roles.cache.some(role => role.name === ARole)) {

        const member1 = (interaction.options.getMember("member") ?? interaction.member) as GuildMember;
        const lastClaimedTimestampKey = member1.user.id + "-" + interaction.guild.id + "-daily-last-claimed";
        const currentTimestamp = 0

        setState(lastClaimedTimestampKey, currentTimestamp);


        return ({ content: `daily reset` });


    } else {

        embed.setColor(`Red`)
            .setDescription(`Your not a Economy Admin`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });

    }
}
