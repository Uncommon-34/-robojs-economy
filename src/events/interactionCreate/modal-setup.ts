import { Flashcore } from 'robo.js';
import { EmbedBuilder } from 'discord.js';

export default async (interaction: any) => {

    if (!interaction.isModalSubmit()) return;
    if (interaction.customId === 'configmodle') {
        const econame = interaction.fields.getTextInputValue('econame');
        const dailyamount = interaction.fields.getTextInputValue('dailyamount');
        const sball = interaction.fields.getTextInputValue('sball');
        const ar = interaction.fields.getTextInputValue('ar');
        const mr = interaction.fields.getTextInputValue('mr') ?? `0`;
        const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)
        const shop10 = await Flashcore.get(`${interaction.guild.id}-shop-TF`)
        const Gr = await Flashcore.get(`${interaction.guild.id}-Gamble-Return`)
        const rs = await Flashcore.get(`${interaction.guild.id}-Rob-Succses`) ?? 40;

        await Flashcore.set(`${interaction.guild.id}-Rob-Succses`, rs)

        const embed = new EmbedBuilder

        // set economy name
        await Flashcore.set(`${interaction.guild.id}-name`, `${econame}`)

        // Set Daily Claim amount
        await Flashcore.set(`${interaction.guild.id}-Daily`, `${dailyamount}`)

        // Set starting balance amount
        await Flashcore.set(`${interaction.guild.id}-Starting`, `${sball}`)

        // set setup command disabel 
        await Flashcore.set(`${interaction.guild.id}-setup`, `0`)

        // set Roles
        await Flashcore.set(`${interaction.guild.id}-Roles-Admin`, `${ar}`)
        await Flashcore.set(`${interaction.guild.id}-Roles-Member`, `${mr}`)

        // embed
        embed.setColor(`Blurple`)
            .setTitle('Successfully Completed Set Up')
            .addFields(
                { name: 'Economy Name:', value: `${econame}` },
                { name: `starting balance Amount: `, value: `${sball}` },
                { name: `Daily Cliam Amount: `, value: `${dailyamount}` },
                { name: `Economy Sign: `, value: `${sign}` },
                { name: `Shop Status: `, value: `${shop10}` },
                { name: `Gamble returns set to: `, value: `${Gr}` },
                { name: `Robbery succsess %: `, value: `${rs}` },
                { name: '\u200B', value: 'Roles:' },
                { name: `Admin Role: `, value: `${ar}` },
                { name: `Member Role: `, value: `${mr}` },
            )
            .setTimestamp()


        await interaction.reply({ embeds: [embed], });
    }

}