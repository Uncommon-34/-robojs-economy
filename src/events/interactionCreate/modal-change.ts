import { Flashcore } from 'robo.js';
import { ActionRowBuilder, ButtonInteraction, ModalBuilder, TextInputBuilder, TextInputStyle } from 'discord.js';

export default async (interaction: any) => {


    if (!interaction.isModalSubmit()) return;

    if (interaction.customId === 'econmodal') {
        //economy name ❤
        const econmodal = interaction.fields.getTextInputValue('econmodal');
        await Flashcore.set(`${interaction.guild.id}-name`, `${econmodal}`)
        await interaction.reply({ content: `Faction Name Set To: ${econmodal}` });
    }

    if (interaction.customId === 'sbamodal') {
        //starting ballance ❤
        const sbamodal = interaction.fields.getTextInputValue('sbamodal') as number;
        await Flashcore.set(`${interaction.guild.id}-Starting`, `${sbamodal}`)
        await interaction.reply({ content: `Starting Balance Set To: ${sbamodal}` });
    }

    if (interaction.customId === 'dcamodal') {
        //daily claim amount ❤
        const dcamodal = interaction.fields.getTextInputValue('dcamodal') as number;
        await Flashcore.set(`${interaction.guild.id}-Daily`, `${dcamodal}`)
        await interaction.reply({ content: `Daily Claim Amount Set To: ${dcamodal}` });
    }

    if (interaction.customId === 'rsmodal') {
        //rob succsess ❤
        const rs = interaction.fields.getTextInputValue('rs') as number;

        await Flashcore.set(`${interaction.guild.id}-Rob-Succsess`, `${rs}`)

        await interaction.reply({ content: `Rob Succsess Rate Set To: ${rs}%` });

    }

    if (interaction.customId === 'armodal') {
        //Roles  ❤
        const ar = interaction.fields.getTextInputValue('ar');
        const mr = interaction.fields.getTextInputValue('mr') ?? `0`;

        await Flashcore.set(`${interaction.guild.id}-Roles-Admin`, `${ar}`)
        await Flashcore.set(`${interaction.guild.id}-Roles-Member`, `${mr}`)

        await interaction.reply({ content: `Roles set to:    Admin: ${ar}    Member: ${mr}` });
    }
}
