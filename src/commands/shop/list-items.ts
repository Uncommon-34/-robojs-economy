import { Flashcore, client, } from "robo.js";
import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChatInputCommandInteraction, EmbedBuilder, GuildMember, Role, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from "discord.js";


export const config = {
    description: "List all Items avalible to buy",
};

export default async (interaction: ChatInputCommandInteraction) => {
    const guild = interaction.guild;
    if (!guild || !client.user) return;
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
    const STF = await Flashcore.get(`${interaction.guild.id}-shop-TF`)
    if (STF === `flase`) {
        embed.setColor(`Red`)
            .setDescription(`Shop is disable on this server`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });

    };

    const ItemID = await Flashcore.get<number>(`${interaction.guild.id}-Shop-ItemID`);
    const econame = await Flashcore.get(`${interaction.guild.id}-name`);
    const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)


    const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item1-Name`)
    const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item1-Role`)
    const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item1-cost`)
    const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item1-Image`)
    const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item1-Description`)

    console.log(itemimage)

    const role = interaction.guild.roles.cache.find(role => role.name === itemrole) as Role;

    embed.setColor(`DarkGrey`)
        .setTitle(`${econame} - ${itemname}`)
        .setDescription(`${itemdes}`)
        .setFields(
            { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
            { name: `Role you get: `, value: `${role}`, inline: true },
        )
        .setImage(itemimage)
        .setTimestamp()
        .setFooter({ text: `Item ID: 1` });


    const select = new StringSelectMenuBuilder()
        .setCustomId('itemlist')
        .setPlaceholder('Make a selection!')

    const limit = ItemID + 1

    for (let i = 1; i < limit; i++) {
        console.log(i)
        const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${i}-Name`)

        select.addOptions(
            new StringSelectMenuOptionBuilder()
                .setLabel(`${itemname}`)
                .setDescription(`Item ID: ${i}`)
                .setValue(`item${i}`),
        );
    }

    const row = new ActionRowBuilder()
        .addComponents(select)

    return ({
        embeds: [embed],
        components: [row],
    });
}