import { Flashcore } from 'robo.js';
import { ActionRowBuilder, ModalBuilder, StringSelectMenuBuilder, StringSelectMenuInteraction, StringSelectMenuOptionBuilder, TextInputBuilder, TextInputStyle } from 'discord.js';

export default async (interaction: any) => {

    if (interaction.isStringSelectMenu()) {

        const i = interaction as StringSelectMenuInteraction;

        if (i.customId === 'settings') {

            console.log(i.values)

            if (i.values.includes('econame')) {
                //economay ❤
                const modal = new ModalBuilder()
                    .setCustomId('econmodal')
                    .setTitle('Economy Name');

                const one = new TextInputBuilder()
                    .setCustomId('econmodal')
                    .setLabel("Set the Economy Name")
                    .setMaxLength(120)
                    .setPlaceholder('Just enter a name!')
                    .setRequired(true)
                    .setStyle(TextInputStyle.Short);

                const firstActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(one);

                modal.addComponents(firstActionRow);

                await interaction.showModal(modal);
            }

            if (i.values.includes('sba')) {
                //starting balance ❤
                const modal = new ModalBuilder()
                    .setCustomId('sbamodal')
                    .setTitle('Starting Balance');

                const one = new TextInputBuilder()
                    .setCustomId('sbamodal')
                    .setLabel("A User starts with when they join")
                    .setMaxLength(10)
                    .setPlaceholder('Just enter a number!')
                    .setRequired(true)
                    .setStyle(TextInputStyle.Short);

                const firstActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(one);

                modal.addComponents(firstActionRow);

                await interaction.showModal(modal);
            }

            if (i.values.includes('dca')) {
                //daily claim amount ❤
                const modal = new ModalBuilder()
                    .setCustomId('dcamodal')
                    .setTitle('Daily Claim Amount');

                const one = new TextInputBuilder()
                    .setCustomId('dcamodal')
                    .setLabel("Set the Amount A User Claims on /daily")
                    .setMaxLength(10)
                    .setPlaceholder('Just enter a number!')
                    .setRequired(true)
                    .setStyle(TextInputStyle.Short);

                const firstActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(one);

                modal.addComponents(firstActionRow);

                await interaction.showModal(modal);
            }


            if (i.values.includes('sign')) {
                //economy sign ❤
                console.log("Selected value:", i.values[0]);
                const select = new StringSelectMenuBuilder()
                    .setCustomId('sign')
                    .setPlaceholder('Make a selection!')
                    .addOptions(
                        new StringSelectMenuOptionBuilder()
                            .setLabel('£ - Pounds')
                            .setDescription('set the sign to the pound')
                            .setValue('£'),
                        new StringSelectMenuOptionBuilder()
                            .setLabel('$ - Dollar')
                            .setDescription('set the sign to dollar')
                            .setValue('$'),
                        new StringSelectMenuOptionBuilder()
                            .setLabel('€ - Eruro')
                            .setDescription('set sign to the eruro')
                            .setValue('€'),
                    );



                const row1 = new ActionRowBuilder()
                    .addComponents(select)

                return interaction.reply({
                    content: `select from the drop down what sign to use:`,
                    components: [row1],
                    ephemeral: true,
                });
            }


            if (i.values.includes('shop')) {
                //shop status ❤
                console.log("Selected value:", i.values[0]);
                const select = new StringSelectMenuBuilder()
                    .setCustomId('shopselect')
                    .setPlaceholder('Make a selection!')
                    .addOptions(
                        new StringSelectMenuOptionBuilder()
                            .setLabel('enable')
                            .setDescription('set the shop to work')
                            .setValue('true'),
                        new StringSelectMenuOptionBuilder()
                            .setLabel('disable')
                            .setDescription('set the shop to not work')
                            .setValue('false'),
                    );



                const row1 = new ActionRowBuilder()
                    .addComponents(select)

                return interaction.reply({
                    content: `select from the drop down weather to use the shop or not:`,
                    components: [row1],
                    ephemeral: true,
                });
            }


            if (i.values.includes('grs')) {
                //gambal returns ❤
                const select = new StringSelectMenuBuilder()
                    .setCustomId('grsselect')
                    .setPlaceholder('change the returns for gambaling!')
                    .addOptions(
                        new StringSelectMenuOptionBuilder()
                            .setLabel('Very High')
                            .setDescription('set gamabling output to very high')
                            .setValue('vh'),
                        new StringSelectMenuOptionBuilder()
                            .setLabel('High')
                            .setDescription('set gamabling output to high')
                            .setValue('h'),
                        new StringSelectMenuOptionBuilder()
                            .setLabel('Med')
                            .setDescription('set gamabling output to mid')
                            .setValue('m'),
                        new StringSelectMenuOptionBuilder()
                            .setLabel('Low')
                            .setDescription('set gamabling output to low')
                            .setValue('l'),
                    );

                console.log("Select data:", select.data);
                select.options.forEach(option => console.log("Option data:", option.data));


                const row1 = new ActionRowBuilder()
                    .addComponents(select)

                return interaction.reply({
                    content: `select from the drop down what gamble returns to use:`,
                    components: [row1],
                    ephemeral: true,
                });
            }

            if (i.values.includes('rs')) {
                //robbary succsess % ❤

                const modal = new ModalBuilder()
                    .setCustomId('rsmodal')
                    .setTitle('Robbary Succses %');

                const one = new TextInputBuilder()
                    .setCustomId('rs')
                    .setLabel("The % of time robbary should be sucsessful")
                    .setMaxLength(2)
                    .setPlaceholder('Just enter a number! dont do the %')
                    .setRequired(true)
                    .setStyle(TextInputStyle.Short);

                const firstActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(one);

                modal.addComponents(firstActionRow);

                await interaction.showModal(modal);

            }




            // ROLES

            if (i.values.includes('ar')) {
                //admin role ❤

                const ar = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`)
                const mr = await Flashcore.get(`${interaction.guild.id}-Roles-Member`)


                const modal = new ModalBuilder()
                    .setCustomId('armodal')
                    .setTitle('Enter The Role Names Exactly As They Are');

                const one = new TextInputBuilder()
                    .setCustomId('ar')
                    .setLabel("Admin Role:")
                    .setMaxLength(50)
                    .setValue(`${ar}`)
                    .setPlaceholder('Enter The Role Name Exactly As It Is!')
                    .setRequired(true)
                    .setStyle(TextInputStyle.Short);

                const two = new TextInputBuilder()
                    .setCustomId('mr')
                    .setLabel("Member Role (Set as 0 to not use):")
                    .setMaxLength(50)
                    .setValue(`${mr}`)
                    .setPlaceholder('Enter The Role Name Exactly As It Is!')
                    .setRequired(false)
                    .setStyle(TextInputStyle.Short);

                const firstActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(one);
                const secondActionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(two);


                modal.addComponents(firstActionRow, secondActionRow);

                await interaction.showModal(modal);

            }
        }
    }
}