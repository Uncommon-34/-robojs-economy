import { Flashcore } from 'robo.js';
import { ActionRowBuilder, ButtonInteraction, EmbedBuilder, ModalBuilder, TextInputBuilder, TextInputStyle } from 'discord.js';

export default async (interaction: any) => {

    if (interaction.isButton()) {
        const i = interaction as ButtonInteraction;
        const sign = await Flashcore.get(`${interaction.guild.id}-Sign`);


        if (i.customId === 'config') {

            const modal = new ModalBuilder()
                .setCustomId('configmodle')
                .setTitle('Set-up Your Economy');

            const econame = new TextInputBuilder()
                .setCustomId('econame')
                .setLabel("What's the name of your Economy?")
                .setMaxLength(120)
                .setPlaceholder('Just a fun name like Bank of Arcadia')
                .setRequired(true)
                .setStyle(TextInputStyle.Short);

            const DA = new TextInputBuilder()
                .setCustomId('dailyamount')
                .setLabel(`How much money (${sign}) should`)
                .setMaxLength(10)
                .setPlaceholder('defualt is 250')
                .setRequired(false)
                .setStyle(TextInputStyle.Short);

            const SB = new TextInputBuilder()
                .setCustomId('sball')
                .setLabel("Set the starting balance?")
                .setMaxLength(10)
                .setPlaceholder('i would recommend 500-1000')
                .setRequired(true)
                .setStyle(TextInputStyle.Short);

            const one = new TextInputBuilder()
                .setCustomId('ar')
                .setLabel("Admin Role:")
                .setMaxLength(50)
                .setPlaceholder('Enter The Role Name Exactly As It Is!')
                .setRequired(true)
                .setStyle(TextInputStyle.Short);

            const two = new TextInputBuilder()
                .setCustomId('mr')
                .setLabel("Member Role (Leave as 0 to not use):")
                .setMaxLength(50)
                .setValue(`0`)
                .setPlaceholder('Enter The Role Name Exactly As It Is!')
                .setRequired(true)
                .setStyle(TextInputStyle.Short);


            const firstActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(econame);
            const secondActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(DA);
            const thirdActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(SB);
            const forthActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(one);
            const fithActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(two);

            modal.addComponents(firstActionRow, secondActionRow, thirdActionRow, forthActionRow, fithActionRow);

            await interaction.showModal(modal);

        }

        if (i.customId === 'info') {

            const embed = new EmbedBuilder

            const econame = await Flashcore.get(`${interaction.guild.id}-name`)
            const dailyamount = await Flashcore.get(`${interaction.guild.id}-Daily`)
            const sball = await Flashcore.get(`${interaction.guild.id}-Starting`)
            const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)
            const shop10 = await Flashcore.get(`${interaction.guild.id}-shop-TF`)
            const Arole = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`)
            const Gr = await Flashcore.get(`${interaction.guild.id}-Gamble-Return`)
            const Mrole = await Flashcore.get(`${interaction.guild.id}-Roles-Member`)
            const rs = await Flashcore.get(`${interaction.guild.id}-Rob-Succses`) ?? 40;


            embed.setColor(`Blurple`)
                .setTitle('Current settings info while setting up')
                .setDescription(`To change settigs do /admin settings change. there are defualt values shown for any setting not changed in set-up. if any values read null or are empty then do /admin settings reset and follow the instructions`)
                .addFields(
                    { name: 'Economy Name:', value: `${econame}` },
                    { name: `starting balance Amount: `, value: `${sball}` },
                    { name: `Daily Cliam Amount: `, value: `${dailyamount}` },
                    { name: `Economy Sign: `, value: `${sign}` },
                    { name: `Shop Status: `, value: `${shop10}` },
                    { name: `Gamble returns set to: `, value: `${Gr}` },
                    { name: `Robbery succsess %: `, value: `${rs}` },
                    { name: '\u200B', value: 'Roles: ' },
                    { name: `Admin Role: `, value: `${Arole}` },
                    { name: `Member Role: `, value: `${Mrole}` },
                )
                .setTimestamp()

            return ({ embeds: [embed] })

        }
    }
}
