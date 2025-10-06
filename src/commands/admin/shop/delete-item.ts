import { Flashcore, client, } from "robo.js";
import { ChatInputCommandInteraction, EmbedBuilder, GuildMember, Role } from "discord.js";


export const config = {
    description: "Add an Item for users top buy",
    options: [

        {
            name: `item-id`,
            description: `the ID of the Item you want to Delete`,
            type: 'integer',
            required: true,
        }

    ],
};


export default async (interaction: ChatInputCommandInteraction) => {
    const guild = interaction.guild;
    if (!guild || !client.user) return;
    const setup = await Flashcore.get(`${interaction.guild.id}-setup`)
    if (setup === 0) {
        return
    }
    const embed = new EmbedBuilder;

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

        const newID = interaction.options.get("item-id")?.value as number;
        const econame = await Flashcore.get(`${interaction.guild.id}-name`);
        const ItemID = await Flashcore.get<number>(`${interaction.guild.id}-Shop-ItemID`);
        const itemmove = newID + 1

        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Name`, `Item Removed`)
        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Role`, `00`)
        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-cost`, `00`)
        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Image`, `00`)
        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Description`, `00`)

        for (let i = itemmove; i < ItemID; i++) {

            const itmeplus = i - 1

            const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${i}-Name`)
            const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${i}-Role`)
            const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${i}-cost`)
            const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${i}-Image`)
            const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${i}-Description`)

            await Flashcore.set(`${interaction.guild.id}-Shop-Item${itmeplus}-Name`, `${itemname}`)
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${itmeplus}-Role`, `${itemrole}`)
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${itmeplus}-cost`, itemcost)
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${itmeplus}-Image`, `${itemimage}`)
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${itmeplus}-Description`, `${itemdes}`)

            await Flashcore.set(`${interaction.guild.id}-Shop-Item${i}-Name`, `Item Removed`)
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${i}-Role`, `00`)
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${i}-cost`, `00`)
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${i}-Image`, `00`)
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${i}-Description`, `00`)

        }

        const id = ItemID - 1
        await Flashcore.set<number>(`${interaction.guild.id}-Shop-ItemID`, id)

        embed.setColor(`DarkGrey`)
            .setTitle(`${econame} - item deleted`)
            .setDescription(`Item deleted from shop`)
            .setTimestamp()

        return ({ embeds: [embed] });
    } else {

        embed.setColor(`Red`)
            .setDescription(`Your not a Economy Admin`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });
    }
}