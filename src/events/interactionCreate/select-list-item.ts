import { Flashcore } from 'robo.js';
import { EmbedBuilder, Role, StringSelectMenuInteraction } from 'discord.js';

export default async (interaction: any) => {

    if (interaction.isStringSelectMenu()) {

        const i = interaction as StringSelectMenuInteraction;

        if (i.customId === 'itemlist') {
            console.log(`itemlist`)
            const econame = await Flashcore.get(`${interaction.guild.id}-name`);
            const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)
            const embed = new EmbedBuilder

            if (i.values.includes('item1')) {
                const num = `1`
                console.log(`1`)
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item2')) {
                const num = `2`
                console.log(`2`)
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item3')) {
                const num = `3`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item4')) {
                const num = `4`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }


            if (i.values.includes('item5')) {
                const num = `5`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }


            if (i.values.includes('item6')) {
                const num = `6`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }


            if (i.values.includes('item7')) {
                const num = `7`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item8')) {
                const num = `8`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }


            if (i.values.includes('item9')) {
                const num = `9`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item10')) {
                const num = `10`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item11')) {
                const num = `11`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item12')) {
                const num = `12`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item13')) {
                const num = `13`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item14')) {
                const num = `14`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item15')) {
                const num = `15`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item16')) {
                const num = `16`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item17')) {
                const num = `17`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item18')) {
                const num = `18`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item19')) {
                const num = `19`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item20')) {
                const num = `20`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item21')) {
                const num = `21`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item22')) {
                const num = `22`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item23')) {
                const num = `23`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item24')) {
                const num = `24`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item25')) {
                const num = `25`
                const itemname = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`)
                const itemrole = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`)
                const itemcost = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-cost`)
                const itemimage = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Image`)
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`)
                const role = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === itemrole) as Role;

                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame} - ${itemname}`)
                    .setDescription(`${itemdes}`)
                    .setFields(
                        { name: `Cost: `, value: `${sign}${itemcost}`, inline: true },
                        { name: `Role you get: `, value: `${role}`, inline: true },
                    )
                    .setImage(`${itemimage}`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: ${num}` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }

            if (i.values.includes('item26')) {
                embed.setColor(`DarkGrey`)
                    .setTitle(`${econame}`)
                    .setDescription(`this shouldnt work`)
                    .setTimestamp()
                    .setFooter({ text: `Item ID: 27` });

                return interaction.reply({
                    embeds: [embed],
                    ephemeral: true,
                });
            }
        }
    }
}