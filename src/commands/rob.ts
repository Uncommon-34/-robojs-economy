import { Flashcore, client, getState, setState } from "robo.js";
import { CommandInteraction, EmbedBuilder, GuildMember } from "discord.js";

export const config = {
    description: "Transfer funds from this factions balance to a singal user",
    options: [
        {
            name: "member",
            description: "The member you want to transfer to",
            type: "user",
            required: true,
        },
    ],
};

export default async (interaction: CommandInteraction) => {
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


    //command

    const rs = await Flashcore.get<number>(`${interaction.guild.id}-Rob-Succsess`)
    const minw = 1;
    const maxw = 100;
    const work = Math.floor(Math.random() * (maxw - minw) + minw) as number;

    const memberrob = (interaction.options.get("member") ?? interaction.member) as GuildMember;;
    const sball = await Flashcore.get<number>(`${interaction.guild.id}-Starting`)
    const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`)
    const key = `${bid}-${member.user.id}-${interaction.guild.id}-balance`;
    const balance = (await Flashcore.get<number>(key)) ?? sball as number;
    const keyrobe = `${memberrob.user.id}-${interaction.guild.id}-balance`;
    const Balancerob = (await Flashcore.get<number>(keyrobe)) ?? 0;
    const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)


    const lastClaimedTimestampKey = interaction.user.id + "-" + interaction.guild.id + "-rob-last";
    const lastClaimedTimestamp = getState<number>(lastClaimedTimestampKey) as number;
    const currentDate = new Date();
    const currentTimestamp = currentDate.getTime();
    const nextClaimTime = new Date(lastClaimedTimestamp + 259200000);


    if (
        !lastClaimedTimestamp ||
        currentTimestamp - lastClaimedTimestamp >= 259200000
    ) {

        setState(lastClaimedTimestampKey, currentTimestamp);
        console.log(work + `, ` + rs)
        if (work <= rs) {

            if (Balancerob <= 100) {
                console.log(`->100`)

                embed.setColor(`Red`)
                    .setTitle('they didnt have enough to steal ')
                    .setDescription(`you snuck up to them and rumaged though there pockets and came up empty. womp womp!`)
                    .setThumbnail(`${memberrob.user.displayAvatarURL()}`)
                    .setImage(`https://imgur.com/LulX8Lx.png`)
                    .setTimestamp()

                return ({ embeds: [embed] });
            }


            if (Balancerob >= 101 && Balancerob <= 500) {
                console.log(`101-500`)
                const min = 50;
                const max = 100;
                const roba = Math.floor(Math.random() * (max - min) + min) as number;

                const robber = balance + roba
                const robe = balance - roba

                await Flashcore.set(key, robber)
                await Flashcore.set(keyrobe, robe)


                embed.setColor(`Green`)
                    .setTitle('Sucsessfuly Robbed')
                    .setDescription(`you snuck up to them and rumaged though there pockets or tho pretty empty you found a bit (${sign}${roba})`)
                    .setThumbnail(`${memberrob.user.displayAvatarURL()}`)
                    .setImage(`https://imgur.com/3IhOAdY.png`)
                    .setTimestamp()

                return ({ embeds: [embed] });
            }


            if (Balancerob >= 501 && Balancerob <= 1000) {
                console.log(`501-1000`)
                const min = 100;
                const max = 500;
                const roba = Math.floor(Math.random() * (max - min) + min) as number;

                const robber = balance + roba
                const robe = balance - roba

                await Flashcore.set(key, robber)
                await Flashcore.set(keyrobe, robe)


                embed.setColor(`Green`)
                    .setTitle('Sucsessfuly Robbed')
                    .setDescription(`you snuck up to them and rumaged though there pockets or tho pretty empty you found a fair amount (${sign}${roba})`)
                    .setThumbnail(`${memberrob.user.displayAvatarURL()}`)
                    .setImage(`https://imgur.com/jech1sp.png`)
                    .setTimestamp()

                return ({ embeds: [embed] });
            }


            if (Balancerob >= 1001 && Balancerob <= 5000) {
                console.log(`1001-5000`)
                const min = 600;
                const max = 1000;
                const roba = Math.floor(Math.random() * (max - min) + min) as number;

                const robber = balance + roba
                const robe = balance - roba

                await Flashcore.set(key, robber)
                await Flashcore.set(keyrobe, robe)


                embed.setColor(`Green`)
                    .setTitle('Sucsessfuly Robbed')
                    .setDescription(`you snuck up to them and rumaged though there pockets and there where rather full but you couldnt take to much with out them noticing (${sign}${roba})`)
                    .setThumbnail(`${memberrob.user.displayAvatarURL()}`)
                    .setImage(`https://imgur.com/qiCH1bu.png`)
                    .setTimestamp()

                return ({ embeds: [embed] });
            }


            if (Balancerob >= 5001 && Balancerob <= 10000) {
                console.log(`5001-10000`)
                const min = 1000;
                const max = 4000;
                const roba = Math.floor(Math.random() * (max - min) + min) as number;

                const robber = balance + roba
                const robe = balance - roba

                await Flashcore.set(key, robber)
                await Flashcore.set(keyrobe, robe)


                embed.setColor(`Green`)
                    .setTitle('Sucsessfuly Robbed')
                    .setDescription(`you snuck up to them and rumaged though there pockets and they where almost full but you only got the top few coins before getting away (${sign}${roba})`)
                    .setThumbnail(`${memberrob.user.displayAvatarURL()}`)
                    .setImage(`https://imgur.com/lgxHBSh.png`)
                    .setTimestamp()

                return ({ embeds: [embed] });
            }


            if (Balancerob >= 10000) {
                console.log(`10000+`)
                const min = 2000;
                const max = 6000;
                const roba = Math.floor(Math.random() * (max - min) + min) as number;

                const robber = balance + roba
                const robe = balance - roba

                await Flashcore.set(key, robber)
                await Flashcore.set(keyrobe, robe)


                embed.setColor(`Green`)
                    .setTitle('Sucsessfuly Robbed')
                    .setDescription(`you snuck up to them and rumaged though there pockets and they where bursting at the seams they where so full you got a heavty amount (${sign}${roba})`)
                    .setThumbnail(`${memberrob.user.displayAvatarURL()}`)
                    .setImage(`https://imgur.com/Z8rUTvI.png`)
                    .setTimestamp()

                return ({ embeds: [embed] });
            }
        } else {

            const min = 100;
            const max = 1000;
            const roba = Math.floor(Math.random() * (max - min) + min) as number;

            const robber = balance - roba

            await Flashcore.set(key, robber)

            embed.setColor(`Red`)
                .setTitle('You Got Caught')
                .setDescription(`you snuck up to them and rumaged though there pockets and they turned around and caught you and have been fined (-${sign}${roba})`)
                .setThumbnail(`${memberrob.user.displayAvatarURL()}`)
                .setImage(`https://imgur.com/0OZzXkV.png`)
                .setTimestamp()

            return ({ embeds: [embed] });
        }

    } else {

        embed.setColor(`Orange`)
            .setTitle('You can not rob yet!')
            .setDescription(`You have already robbed someone recently its to hot at the minute. You can rob again on ${nextClaimTime.toLocaleString()}`)
            .setTimestamp()
        return ({ embeds: [embed] });

    }
}


