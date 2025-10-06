import { Flashcore } from 'robo.js';
import { ActionRowBuilder, ButtonInteraction, ModalBuilder, TextInputBuilder, TextInputStyle } from 'discord.js';

export default async (interaction: any) => {

    if (interaction.isButton()) {
        const i = interaction as ButtonInteraction;
        const sign = await Flashcore.get(`${interaction.guild.id}-Sign`);


        if (i.customId === 'Create') {

            const modal = new ModalBuilder()
                .setCustomId('itemmodal')
                .setTitle('add item');

            const econame = new TextInputBuilder()
                .setCustomId('itemname')
                .setLabel("What's the name of the item?")
                .setMaxLength(150)
                .setPlaceholder('Just a name!')
                .setRequired(true)
                .setStyle(TextInputStyle.Short);

            const DA = new TextInputBuilder()
                .setCustomId('itemdescription')
                .setLabel(`whats the description of the item`)
                .setMaxLength(500)
                .setPlaceholder('The Details of what they are buying')
                .setRequired(true)
                .setStyle(TextInputStyle.Paragraph);

            const SB = new TextInputBuilder()
                .setCustomId('itemcost')
                .setLabel("Set the item cost")
                .setMaxLength(15)
                .setPlaceholder('max: 999,999,999,999,999')
                .setRequired(true)
                .setStyle(TextInputStyle.Short);

            const one = new TextInputBuilder()
                .setCustomId('itemrole')
                .setLabel("Role There Buying")
                .setMaxLength(75)
                .setPlaceholder('Enter The Role Name Exactly As It Is!')
                .setRequired(true)
                .setStyle(TextInputStyle.Short);


            const two = new TextInputBuilder()
                .setCustomId('itemimage')
                .setLabel("Image URL")
                .setMaxLength(300)
                .setPlaceholder('Enter The URL from imgur add .png or leave blank')
                .setRequired(false)
                .setStyle(TextInputStyle.Short);


            const firstActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(econame);
            const secondActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(DA);
            const thirdActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(SB);
            const forthActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(one);
            const fithActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(two);

            modal.addComponents(firstActionRow, secondActionRow, thirdActionRow, forthActionRow, fithActionRow);

            await interaction.showModal(modal);

        }
    }
}
