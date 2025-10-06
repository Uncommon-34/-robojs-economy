import { Flashcore, client, } from "robo.js";
import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChatInputCommandInteraction, EmbedBuilder, GuildMember, Role } from "discord.js";


export const config = {
    description: "Add an Item for users top buy",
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

        const econame = await Flashcore.get(`${interaction.guild.id}-name`);
        const ItemID = (await Flashcore.get<number>(`${interaction.guild.id}-Shop-ItemID`));

        if (ItemID >= 24) {
            const newID = 24 as number
            await Flashcore.set<number>(`${interaction.guild.id}-Shop-ItemID`, newID)
            return ({ content: `Items are full max is 24 and you reached it` })
        }

        embed.setColor(`DarkGrey`)
            .setTitle(`${econame}`)
            .setDescription(`Creating Item Here Is A List Of What You'll Need Before Hittiing The Button
                Item Name: A Name For your Ite
                Item Description: A Description For your Item
                Item Coast: How Much Money Your Item Will Cost
                Role There Buying: The Exact Role Name they will get when they Buy This Item
                Item Image: A URL To An Image From Imgur or other Places
            `)
            .setTimestamp()

        const cancel = new ButtonBuilder()
            .setCustomId('Create')
            .setLabel('Create Item')
            .setStyle(ButtonStyle.Primary)

        const row = new ActionRowBuilder()
            .addComponents(cancel)

        return ({
            embeds: [embed],
            components: [row],
            ephemeral: true,
        });
    } else {
        embed.setColor(`Red`)
            .setDescription(`Your not a Economy Admin`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });
    }
}