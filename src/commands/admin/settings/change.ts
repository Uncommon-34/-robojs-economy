import { Flashcore } from "robo.js";
import { ActionRowBuilder, ChatInputCommandInteraction, EmbedBuilder, GuildMember, Role, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from "discord.js";

export const config = {
    description: "shows your balance!",
};

export default async (interaction: ChatInputCommandInteraction) => {
    if (interaction.guild === null) return;
    const setup = await Flashcore.get(`${interaction.guild.id}-setup`)
    if (setup === 0) {
        return
    }
    const embed = new EmbedBuilder
    // are you eco admin
    const member = interaction.member as GuildMember
    const ARole = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`);
    if (member.roles.cache.some(role => role.name === ARole)) {

        const econame = await Flashcore.get(`${interaction.guild.id}-name`) ?? 0
        const dailyamount = await Flashcore.get(`${interaction.guild.id}-Daily`) ?? 0
        const sball = await Flashcore.get(`${interaction.guild.id}-Starting`) ?? 0
        const sign = await Flashcore.get(`${interaction.guild.id}-Sign`) ?? 0
        const shop10 = await Flashcore.get(`${interaction.guild.id}-shop-TF`) ?? 0
        const Arole = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`) ?? 0
        const Mrole = await Flashcore.get(`${interaction.guild.id}-Roles-Member`) ?? 0
        const Gr = await Flashcore.get(`${interaction.guild.id}-Gamble-Return`) ?? 0
        const rs = await Flashcore.get(`${interaction.guild.id}-Rob-Succses`) ?? 0


        const rolegrabar = interaction.guild.roles.cache.find(role => role.name === Arole) as Role;
        const rolegrabmr = interaction.guild.roles.cache.find(role => role.name === Mrole) as Role;

        embed.setColor(`Blurple`)
            .setTitle('Current settings you can change these in the drop down')
            .addFields(
                { name: 'Economy Name:', value: `${econame}` },
                { name: `starting balance Amount: `, value: `${sball}` },
                { name: `Daily Cliam Amount: `, value: `${dailyamount}` },
                { name: `Economy Sign: `, value: `${sign}` },
                { name: `Shop Status: `, value: `${shop10}` },
                { name: `Gamble returns set to: `, value: `${Gr}` },
                { name: `Robbery succsess %: `, value: `${rs}` },
                { name: `Admin Role: `, value: `${rolegrabar}` },
                { name: `Member Role: `, value: `${rolegrabmr}` },
            )
            .setTimestamp()


        const select = new StringSelectMenuBuilder()
            .setCustomId('settings')
            .setPlaceholder('What Settings to Change?')
            .addOptions(
                new StringSelectMenuOptionBuilder()
                    .setLabel('Economy Name')
                    .setDescription('Change the name')
                    .setValue('econame'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Starting Balance')
                    .setDescription('Change the Starting Balance Amount')
                    .setValue('sba'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Daily Cliam')
                    .setDescription('Chnage the Daily Cliam Amount')
                    .setValue('dca'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Economy Sign')
                    .setDescription('Chnage the Economy Sign')
                    .setValue('sign'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Shop Status')
                    .setDescription('enable/disable the shop')
                    .setValue('shop'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Gamble returns')
                    .setDescription('Chnage the Gamble returns')
                    .setValue('grs'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Robbery succsess %')
                    .setDescription('Chnage the Robbery succsess %')
                    .setValue('rs'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Roles')
                    .setDescription('Chnage the roles')
                    .setValue('ar'),
            );

        const row = new ActionRowBuilder()
            .addComponents(select)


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