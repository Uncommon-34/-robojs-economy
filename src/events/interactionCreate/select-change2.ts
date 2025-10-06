import { Flashcore } from 'robo.js';
import { StringSelectMenuInteraction } from 'discord.js';

export default async (interaction: any) => {

    if (interaction.isStringSelectMenu()) {

        const i = interaction as StringSelectMenuInteraction;

        if (i.customId === 'sign') {
            //sign select ❤

            if (i.values.includes('£')) {

                await Flashcore.set(`${interaction.guild.id}-Sign`, `£`)
                return interaction.reply({ content: `Sign Set To: £` })

            }

            if (i.values.includes('$')) {

                await Flashcore.set(`${interaction.guild.id}-Sign`, `$`)
                return interaction.reply({ content: `Sign Set To: $` })

            }

            if (i.values.includes('€')) {

                await Flashcore.set(`${interaction.guild.id}-Sign`, `€`)
                return interaction.reply({ content: `Sign Set To: €` })

            }
        }

        if (i.customId === 'shopselect') {
            //shop select ❤

            if (i.values.includes('true')) {

                await Flashcore.set(`${interaction.guild.id}-shop-TF`, `true`)
                return interaction.reply({ content: `Shop Status Set To: True` })

            }

            if (i.values.includes('false')) {

                await Flashcore.set(`${interaction.guild.id}-shop-TF`, `false`)
                return interaction.reply({ content: `Shop Status Set To: False` })

            }
        }

        if (i.customId === 'grsselect') {
            //gambal return select ❤

            if (i.values.includes('vh')) {

                await Flashcore.set(`${interaction.guild.id}-Gamble-Return`, `VeryHigh`)
                return interaction.reply({ content: `Gambal Returns Set To: Very High` })

            }

            if (i.values.includes('h')) {

                await Flashcore.set(`${interaction.guild.id}-Gamble-Return`, `High`)
                return interaction.reply({ content: `Gambal Returns Set To: High` })

            }

            if (i.values.includes('m')) {

                await Flashcore.set(`${interaction.guild.id}-Gamble-Return`, `Med`)
                return interaction.reply({ content: `Gambal Returns Set To: Med` })

            }

            if (i.values.includes('l')) {

                await Flashcore.set(`${interaction.guild.id}-Gamble-Return`, `Low`)
                return interaction.reply({ content: `Gambal Returns Set To: Low` })

            }
        }
    }
}