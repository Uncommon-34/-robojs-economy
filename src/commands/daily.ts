import { Flashcore, client, getState, setState } from "robo.js";
import { ChatInputCommandInteraction, EmbedBuilder, GuildMember, Interaction } from "discord.js";

export const config = {
    description: "claims your daily reward",
};

export default async (interaction: ChatInputCommandInteraction) => {
    const guild = interaction.guild;
    if (!guild || !client.user) return;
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

    //daily code
    const lastClaimedTimestampKey = interaction.user.id + "-" + interaction.guild.id + "-daily-last-claimed";
    const lastClaimedTimestamp = getState<number>(lastClaimedTimestampKey) as number;
    const currentDate = new Date();
    const currentTimestamp = currentDate.getTime();
    const nextClaimTime = new Date(lastClaimedTimestamp + 86400000);
    const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)
    const Name = await Flashcore.get(`${interaction.guild.id}-name`)


    if (
        !lastClaimedTimestamp ||
        currentTimestamp - lastClaimedTimestamp >= 86400000
    ) {

        setState(lastClaimedTimestampKey, currentTimestamp);

        const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`)
        const key = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
        const sballStr = await Flashcore.get<string>(`${interaction.guild.id}-Starting`);
        const sball = parseInt(sballStr);

        const DA = await Flashcore.get<string>(`${interaction.guild.id}-Daily`);
        const DAValue = parseInt(DA);

        const currentBalanceStr = await Flashcore.get<string>(key);
        const currentBalance = parseInt(currentBalanceStr) || sball;

        const newBalance = currentBalance + DAValue;



        await Flashcore.set(key, newBalance)

        embed.setColor(`Green`)
            .setTitle(`${Name}`)
            .setDescription(`You Claimed your daily ${sign}${DA} reward!!`)
            .addFields(
                { name: 'Old Balance: ', value: `${sign}${currentBalance}`, inline: true },
                { name: 'New Balance: ', value: `${sign}${newBalance}`, inline: true },
            )
            .setTimestamp()


        //reset leaderboard code
        const place = await Flashcore.get(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`)

        if (place === `10`) {
            const num = `10`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `9`) {
            const num = `9`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `8`) {
            const num = `8`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `7`) {
            const num = `7`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `6`) {
            const num = `6`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `5`) {
            const num = `5`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `4`) {
            const num = `4`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `3`) {
            const num = `3`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `2`) {
            const num = `2`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        } if (place === `1`) {
            const num = `1`
            const amount = await Flashcore.get(`${interaction.guild.id}-Leaderboard-Amount-${num}`) as number
            if (newBalance < amount) {
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-User-${num}`, `not claimed`)
                await Flashcore.set(`${interaction.guild.id}-Leaderboard-Amount-${num}`, `0`)
                await Flashcore.set(`${interaction.guild.id}-${interaction.user.id}-Leaderboard-Place`, `0`)
            }
        }

    } else {

        embed.setColor(`Green`)
            .setTitle('You can not claim yet!')
            .setDescription(`You have already claimed your daily reward. You can claim again on ${nextClaimTime.toLocaleString()}`)
            .setTimestamp()
    }

    return ({ embeds: [embed], ephemeral: true });
};