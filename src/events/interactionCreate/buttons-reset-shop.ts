import { Flashcore } from 'robo.js';
import { ButtonInteraction, EmbedBuilder, GuildMember } from 'discord.js';

export default async (interaction: any) => {

    if (interaction.isButton()) {
        const i = interaction as ButtonInteraction;
        const sign = await Flashcore.get(`${interaction.guild.id}-Sign`);


        if (i.customId === 'economyreset') {

            const member = interaction.member as GuildMember
            if (member.permissions.has(`Administrator`)) {

                const embed = new EmbedBuilder

                embed.setColor(`Green`)
                    .setTitle(`reset the economy `)
                    .setDescription(`reset the shop, balances and leaderboard`)
                    .setTimestamp()

                const min = 1;
                const max = 99999999999999999;
                const rando = Math.floor(Math.random() * (max - min) + min) as number;

                console.log(`random number for balance id: ` + rando)

                await Flashcore.set<number>(`${interaction.guild.id}-Shop-ItemID`, 0)
                await Flashcore.set<number>(`${interaction.guild.id}-Balance-Id`, rando)



                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-1`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-1`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-2`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-2`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-3`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-3`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-4`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-4`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-5`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-5`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-6`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-6`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-7`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-7`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-8`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-8`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-9`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-9`, `0`)

                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-10`, `0`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-10`, `0`)

                return interaction.reply({ embeds: [embed], });

            }
        }

        if (i.customId === 'confirmshopreset') {

            const embed = new EmbedBuilder

            embed.setColor(`Green`)
                .setTitle(`reset the shop items `)
                .setDescription(`doing this will mean you lose all current items in the shop`)
                .setTimestamp()

            await Flashcore.set<number>(`${interaction.guild.id}-Shop-ItemID`, 0)

            return interaction.reply({ embeds: [embed], });

        }
    }
}