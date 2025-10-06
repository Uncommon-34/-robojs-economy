import { Flashcore, client, } from "robo.js";
import { ActionRowBuilder, ChatInputCommandInteraction, EmbedBuilder, GuildMember, Role, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from "discord.js";


export const config = {
    description: "Want to buy an item. its simple just get the item ID",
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
    const MRole = await Flashcore.get(`${interaction.guild.id}-Roles-Member`);
    if (MRole !== `0`) {
        if (member.roles.cache.some(role => role.name === MRole)) {
            embed.setColor(`Red`)
                .setDescription(`Your not a Economy Member get the @${MRole} role to use the economy`)
                .setTimestamp()

            return ({ embeds: [embed], ephemeral: true });
        }
    }


    // if shop is disabled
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



    embed.setColor(`DarkGrey`)
        .setTitle(`${econame} - Buy An Item`)
        .setTimestamp()

    const select = new StringSelectMenuBuilder()
        .setCustomId('itembuy')
        .setPlaceholder('Make a selection!')

    const limit = ItemID + 1

    for (let i = 1; i < limit; i++) {
        console.log(i)
        const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${i}-Name`)
        const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${i}-cost`)

        select.addOptions(
            new StringSelectMenuOptionBuilder()
                .setLabel(`${itemname} - ${sign}${itemcost}`)
                .setDescription(`Item ID: ${i}`)
                .setValue(`item${i}`),
        );
    }

    const row = new ActionRowBuilder()
        .addComponents(select)

    return ({
        embeds: [embed],
        components: [row],
        ephemeral: true,
    });
}