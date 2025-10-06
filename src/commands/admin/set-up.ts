 import { Flashcore, client } from "robo.js";
import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChatInputCommandInteraction, EmbedBuilder, GuildMember, Role, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, } from "discord.js";



export const config = {
    description: "inital set up for economy",
    options: [

        {
            name: "sign",
            description: "what sign should the economy use?",
            type: "string",
            required: false,
            choices: [
                {
                    name: "£ - Pounds",
                    value: "1"
                },
                {
                    name: "$ - Dollar",
                    value: "2"
                },
                {
                    name: "€ - Eruro",
                    value: "3"
                },
            ]
        },

        {
            name: `use-shop`,
            description: `enabel or disable the shop`,
            type: 'boolean',
            required: true,
        },

        {
            name: "gamble-returns",
            description: "Set how hight the returns are from a win in gambleing",
            type: "string",
            required: true,
            choices: [
                {
                    name: "Very High",
                    value: "VH"
                },
                {
                    name: "High",
                    value: "H"
                },
                {
                    name: "Med",
                    value: "M"
                },
                {
                    name: "Low",
                    value: "L"
                },
            ]
        },
    ],
};

export default async (interaction: ChatInputCommandInteraction) => {
    const guild = interaction.guild;
    if (!guild) return;
    const embed = new EmbedBuilder;
    const member = interaction.member as GuildMember

    if (!member.permissions.has(`Administrator`)) { return (`you dont have administraitor permition`) };

    const work = await Flashcore.get(`${interaction.guild.id}-setup`)

    if (work === 0) {
        embed.setColor(`Red`)
            .setTitle('youve Already Completed Set Up, all inputs you used above where not used, use either:')
            .addFields(
                { name: `to see current settings: `, value: `/admin settings info` },
                { name: `to change settings: `, value: `/admin settings change` }
            )
            .setTimestamp()
        return ({ embeds: [embed] });
    } else {

        const sign = interaction.options.get("sign")?.value as string;
        const Shop = interaction.options.get("use-shop")?.value as boolean
        const GR = interaction.options.get("gamble-returns")?.value as string;


        //set sign
        switch (sign) {
            case '1':
                await Flashcore.set(`${interaction.guild.id}-Sign`, `£`)

                break;

            case '2':
                await Flashcore.set(`${interaction.guild.id}-Sign`, `$`)

                break;

            case '3':
                await Flashcore.set(`${interaction.guild.id}-Sign`, `€`)

                break;
            default:
                await Flashcore.set(`${interaction.guild.id}-Sign`, `$`)

        }



        //Enabel / disable shop feature
        if (Shop === true) {
            await Flashcore.set(`${interaction.guild.id}-shop-TF`, `true`)

        } else if (Shop === false) {
            await Flashcore.set(`${interaction.guild.id}-shop-TF`, `false`)
        }


        //Gambel returns
        switch (GR) {
            case `VH`:
                await Flashcore.set(`${interaction.guild.id}-Gamble-Return`, `VeryHigh`)
                break;
            case `H`:
                await Flashcore.set(`${interaction.guild.id}-Gamble-Return`, `High`)
                break;
            case `M`:
                await Flashcore.set(`${interaction.guild.id}-Gamble-Return`, `Med`)
                break;
            case `L`:
                await Flashcore.set(`${interaction.guild.id}-Gamble-Return`, `Low`)
                break;
        }

        // buttons for custom name, Gamble returns and Daily amount starting balance
        const custom = new ButtonBuilder()
            .setCustomId('config')
            .setLabel('Continue Set-up')
            .setStyle(ButtonStyle.Success)

        const info = new ButtonBuilder()
            .setCustomId('info')
            .setLabel('Get All Info')
            .setStyle(ButtonStyle.Primary)


        const row = new ActionRowBuilder()
            .addComponents(custom, info)


        //setting defualt settings can change later
        //Rob succses %
        await Flashcore.set(`${interaction.guild.id}-Rob-Succses`, `30`)

        //Rob amount stolen top
        await Flashcore.set(`${interaction.guild.id}-Rob-Top`, `3000`)

        //Rob amount stolen bottom
        await Flashcore.set(`${interaction.guild.id}-Rob-Bottom`, `100`)


        //embed and return

        return ({
            content: `Set-up`,
            components: [row],
            ephemeral: true,
        });


    }
}