import { Flashcore } from "robo.js";
import { CommandInteraction, EmbedBuilder, GuildMember, Interaction } from "discord.js";
import { sign } from "crypto";

export const config = {
    description: "roll a 6 sided dice if you win you gain money",
    options: [
        {
            name: "amount",
            description: "The amount you want to gamble",
            type: "integer",
            required: true,
            min: 10,
        },

        {
            name: "number",
            description: "pick a number from 1-6",
            type: "integer",
            required: true,
            min: 1,
            max: 6,
        },
    ],
};

export default async (interaction: CommandInteraction) => {
    if (interaction.guild === null) return;
    const setup = await Flashcore.get(`${interaction.guild.id}-setup`)
    if (setup === 0) {
        return
    }
    // are you eco admin
    const embed = new EmbedBuilder;
    const member = interaction.member as GuildMember
    const MRole = await Flashcore.get(`${interaction.guild.id}-Roles-Member`);
    if (MRole !== `0`) {
        if (member.roles.cache.some(role => role.name === MRole)) {
            embed.setColor(`Red`)
                .setDescription(`Your not a Economy Member get the @${MRole} role to use the economy`)
                .setTimestamp()

            return ({ embeds: [embed], ephemeral: true });
        }
    }
    const amount = interaction.options.get("amount")?.value as number;
    const number = interaction.options.get("number")?.value as number;
    const min = 1;
    const max = 6;
    const winnum = Math.floor(Math.random() * (max - min) + min) as number;
    const sball = await Flashcore.get<number>(`${interaction.guild.id}-Starting`)
    const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`)
    const key = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
    const currentBalance = (await Flashcore.get<number>(key)) ?? sball as number;
    const loseBalance = Math.floor(currentBalance - amount);
    const GR = await Flashcore.get(`${interaction.guild.id}-Gamble-Return`);
    const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)

    switch (winnum) {
        case 1:
            embed.setThumbnail('https://i.imgur.com/yoDv7FK.png')
            break;
        case 2:
            embed.setThumbnail('https://i.imgur.com/E0LeK3L.png')
            break;
        case 3:
            embed.setThumbnail('https://i.imgur.com/4hPVbIk.png')
            break;
        case 4:
            embed.setThumbnail('https://i.imgur.com/jST5KfA.png')
            break;
        case 5:
            embed.setThumbnail('https://i.imgur.com/07xOter.png')
            break;
        case 6:
            embed.setThumbnail('https://i.imgur.com/7p65Ypf.png')
            break;
        default:

    }

    if (currentBalance >= amount) {
        if (winnum === number) {

            if (GR === `VeryHigh`) {
                const x = 3
                const wina = Math.floor(amount * x);
                const newBalance = Math.floor(currentBalance + wina);
                await Flashcore.set(key, newBalance)
                embed.addFields(
                    { name: 'You Won: ', value: `${sign}${Math.floor(amount * x)}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
                )
            } else if (GR === `High`) {
                const x = 2.5
                const wina = Math.floor(amount * x);
                const newBalance = Math.floor(currentBalance + wina);
                await Flashcore.set(key, newBalance)
                embed.addFields(
                    { name: 'You Won: ', value: `${sign}${Math.floor(amount * x)}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
                )
            } else if (GR === `Med`) {
                const x = 2
                const wina = Math.floor(amount * x);
                const newBalance = Math.floor(currentBalance + wina);
                await Flashcore.set(key, newBalance)
                embed.addFields(
                    { name: 'You Won: ', value: `${sign}${Math.floor(amount * x)}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
                )
            } else if (GR === `Low`) {
                const x = 1.5
                const wina = Math.floor(amount * x);
                const newBalance = Math.floor(currentBalance + wina);
                await Flashcore.set(key, newBalance)
                embed.addFields(
                    { name: 'You Won: ', value: `${sign}${Math.floor(amount * x)}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
                )
            }

            embed.setColor(0x00e03c)
                .setTitle(`You Won it rolled a ${winnum}`)
                .setTimestamp()

            return ({ embeds: [embed] })

        } else {
            await Flashcore.set(key, loseBalance)

            embed.setColor(0xe00000)
                .setTitle(`You Lost it rolled a ${winnum}`)
                .addFields(
                    { name: 'You lost: ', value: `${sign}${amount}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${loseBalance}`, inline: true },
                )
                .setTimestamp()

            return ({ embeds: [embed] });
        }
    } else {
        embed.setDescription(`You do not have sufficient funds to gamble ${sign}${amount} try a smaller number`)
        return ({ embeds: [embed], ephemeral: true });;
    }
};
