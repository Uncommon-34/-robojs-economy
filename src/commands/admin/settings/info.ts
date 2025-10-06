import { Flashcore } from "robo.js";
import { ChatInputCommandInteraction, EmbedBuilder, GuildMember, Role } from "discord.js";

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


        const econame = await Flashcore.get(`${interaction.guild.id}-name`)
        const dailyamount = await Flashcore.get(`${interaction.guild.id}-Daily`)
        const sball = await Flashcore.get(`${interaction.guild.id}-Starting`)
        const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)
        const shop10 = await Flashcore.get(`${interaction.guild.id}-shop-TF`)
        const Arole = await Flashcore.get(`${interaction.guild.id}-Roles-Admin`)
        const Gr = await Flashcore.get(`${interaction.guild.id}-Gamble-Return`)
        const Mrole = await Flashcore.get(`${interaction.guild.id}-Roles-Member`)
        const rs = await Flashcore.get(`${interaction.guild.id}-Rob-Succses`)


        const rolegrabar = interaction.guild.roles.cache.find(role => role.name === Arole) as Role;
        const rolegrabmr = interaction.guild.roles.cache.find(role => role.name === Mrole) as Role;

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
                { name: `Admin Role: `, value: `${rolegrabar}` },
                { name: `Member Role: `, value: `${rolegrabmr}` },
            )
            .setTimestamp()

        return ({ embeds: [embed] })

    } else {
        embed.setColor(`Red`)
            .setDescription(`Your not a Economy Admin`)
            .setTimestamp()

        return ({ embeds: [embed], ephemeral: true });
    }


}