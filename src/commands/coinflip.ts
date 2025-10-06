import { Flashcore } from "robo.js";
import { CommandInteraction, EmbedBuilder, GuildMember, } from "discord.js";


export const config = {
    description: "flip a coin winning multiplyer is 1.75x",
    options: [
        {
            name: "amount",
            description: "The amount you want to gamble",
            type: "integer",
            required: true,
            min: 5,
        },

        {
            name: "choice",
            description: "heads ot tails",
            type: "string",
            required: true,
            choices: [
                {
                    name: "Heads",
                    value: "1"
                },
                {
                    name: "Tails",
                    value: "2"
                }
            ]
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
    const choice = interaction.options.get("choice")?.value as string; // Changed to string as you're comparing with "1" or "2"
    const min = 1;
    const max = 2;
    const winnum = Math.floor(Math.random() * (max - min + 1)) + min as number; // Fixed random number generation
    const sball = await Flashcore.get<number>(`${interaction.guild.id}-Starting`)
    const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`)
    const key = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
    const currentBalance = (await Flashcore.get<number>(key)) ?? sball as number;
    const loseBalance = currentBalance - amount;
    const GR = await Flashcore.get(`${interaction.guild.id}-Gamble-Return`);
    const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)



    switch (winnum) {
        case min:
            embed.setThumbnail(`https://i.imgur.com/FIJDnZZ.png`);
            break;
        case max:
            embed.setThumbnail(`https://i.imgur.com/zvOP5Wb.png`);
            break;
    }

    if (currentBalance >= amount) {
        if (parseInt(choice) === winnum) { // Ensure choice is compared as numbers

            if (GR === `VeryHigh`) {
                const x = 2;
                const wina = Math.floor(amount * x);
                const newBalance = Math.floor(currentBalance + wina);
                await Flashcore.set(key, newBalance)
                embed.addFields(
                    { name: 'You Won: ', value: `${sign}${Math.floor(amount * x)}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
                )
            } else if (GR === `High`) {
                const x = 1;
                const wina = Math.floor(amount * x);
                const newBalance = Math.floor(currentBalance + wina);
                await Flashcore.set(key, newBalance)
                embed.addFields(
                    { name: 'You Won: ', value: `${sign}${Math.floor(amount * x)}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
                )
            } else if (GR === `Med`) {
                const x = 0.75
                const wina = Math.floor(amount * x);
                const newBalance = Math.floor(currentBalance + wina);
                await Flashcore.set(key, newBalance)
                embed.addFields(
                    { name: 'You Won: ', value: `${sign}${Math.floor(amount * x)}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
                )
            } else if (GR === `Low`) {
                const x = 0.5
                const wina = Math.floor(amount * x);
                const newBalance = Math.floor(currentBalance + wina);
                await Flashcore.set(key, newBalance)
                embed.addFields(
                    { name: 'You Won: ', value: `${sign}${Math.floor(amount * x)}`, inline: true },
                    { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
                )
            }

            embed.setColor(`Green`)
                .setTitle(`It's a ${winnum === 1 ? "Heads" : "Tails"}!!!`)
                .setTimestamp()
            return ({ embeds: [embed] })
        } else {
            await Flashcore.set(key, loseBalance);
            embed.setColor(`Red`)
                .setTitle(`It's a ${winnum === 1 ? "Heads" : "Tails"}`)
                .addFields(
                    { name: 'You Lost', value: `${sign}${amount}`, inline: true },
                    { name: 'New Balance', value: `${sign}${loseBalance}`, inline: true },
                )
                .setTimestamp()
            return ({ embeds: [embed] });
        }
    } else {
        embed.setColor(0x001f45)
            .setDescription(`You do not have sufficient funds to gamble ${sign}${amount}. Try a smaller number.`)
            .setTimestamp()
        return ({ embeds: [embed], ephemeral: true });
    }
};
