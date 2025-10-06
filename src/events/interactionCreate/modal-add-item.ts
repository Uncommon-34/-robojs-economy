import { Flashcore } from 'robo.js';
import { EmbedBuilder, Role } from 'discord.js';

export default async (interaction: any) => {

    if (!interaction.isModalSubmit()) return;
    if (interaction.customId === 'itemmodal') {

        const itemname = interaction.fields.getTextInputValue('itemname');
        const itemdescription = interaction.fields.getTextInputValue('itemdescription');
        const itemcost = interaction.fields.getTextInputValue('itemcost');
        const itemrole = interaction.fields.getTextInputValue('itemrole');
        const image = interaction.fields.getTextInputValue('itemimage');
        const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)
        const embed = new EmbedBuilder

        const ItemID = await Flashcore.get<number>(`${interaction.guild.id}-Shop-ItemID`) ?? 0;
        const newID = typeof ItemID === 'number' ? ItemID + 1 : 0;
        await Flashcore.set<number>(`${interaction.guild.id}-Shop-ItemID`, newID)
        console.log(ItemID, newID)
        if (image == ``) {
            const itemimage = `https://imgur.com/7XdRVxg.png`
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Image`, `${itemimage}`)
            embed.setImage(itemimage)
            console.log(itemimage)
        } else {
            const itemimage = image
            await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Image`, `${itemimage}`)
            embed.setImage(itemimage)
            console.log(itemimage)
        }


        const role = interaction.guild.roles.cache.find((role: { name: any; }) => role.name === itemrole) as Role;

        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Name`, `${itemname}`)
        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Role`, `${itemrole}`)
        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-cost`, `${itemcost}`)
        await Flashcore.set(`${interaction.guild.id}-Shop-Item${newID}-Description`, `${itemdescription}`)

        // embed
        embed.setColor(`DarkGrey`)
            .setTitle(`${itemname}`)
            .setDescription(`${itemdescription}`)
            .addFields(
                { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                { name: `Role you get: `, value: `${role}`, inline: true },
            )
            .setTimestamp()
            .setFooter({ text: `Item ID: ` + newID });


        await interaction.reply({
            content: `Succsessfully made item Heres a Preview`,
            embeds: [embed],
        });

    }
}