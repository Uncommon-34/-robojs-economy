import { Flashcore, getState, setState } from "robo.js";
import { ChatInputCommandInteraction, EmbedBuilder, GuildMember } from "discord.js";

export const config = {
    description: "shows your balance!",
};

export default async (interaction: ChatInputCommandInteraction) => {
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

    const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)
    const sball = await Flashcore.get<number>(`${interaction.guild.id}-Starting`)
    const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`)
    const key = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
    const currentBalance = (await Flashcore.get<number>(key)) ?? sball as number;


    embed.setTitle(`${interaction.user.displayName}'s Balance`)
        .setColor(`Grey`)
        .addFields(
            { name: 'Your Balance:', value: `${sign}${currentBalance}` },
        )
        .setTimestamp()


    //leaderborad stuff

    for (let i = 1; i < 11; i++) {
        const user = await Flashcore.get(`${interaction.guild.id}-Leaderboard-User-${i}`)
        if (user == interaction.user.displayName) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${i}`, `0`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${i}`, `0`)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
        }
    }

    const ten = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-10`)
    const nine = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-9`)
    const eight = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-8`)
    const seven = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-7`)
    const six = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-6`)
    const five = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-5`)
    const four = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-4`)
    const three = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-3`)
    const two = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-2`)
    const one = await Flashcore.get<number>(`${interaction.guild.id}-Leaderboard-Amount-1`)

    if (currentBalance > ten) {
        setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 10)
        if (currentBalance >= nine) {
            setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 9)
            if (currentBalance >= eight) {
                setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 8)
                if (currentBalance >= seven) {
                    setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 7)
                    if (currentBalance >= six) {
                        setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 6)
                        if (currentBalance >= five) {
                            setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 5)
                            if (currentBalance >= four) {
                                setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 4)
                                if (currentBalance >= three) {
                                    setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 3)
                                    if (currentBalance >= two) {
                                        setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 2)
                                        if (currentBalance >= one) {
                                            setState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`, 1)
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        const test = getState<number>(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-User-test`)

        if (test === 10) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-10`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-10`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `10`)

        } if (test === 9) {
            const place = await Flashcore.get(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`)

            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-9`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-9`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `9`)
        } if (test === 8) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-8`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-8`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `8`)
        } if (test === 7) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-7`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-7`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `7`)
        } if (test === 6) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-6`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-6`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `6`)
        } if (test === 5) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-5`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-5`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `5`)
        } if (test === 4) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-4`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-4`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `4`)
        } if (test === 3) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-3`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-3`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `3`)
        } if (test === 2) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-2`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-2`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `2`)
        } if (test === 1) {
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-1`, `${interaction.user.displayName}`)
            await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-1`, currentBalance)
            await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `1`)
        }
        return ({ embeds: [embed] })
    }
}