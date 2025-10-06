import { Flashcore } from 'robo.js';
import { EmbedBuilder, GuildMember, Role, StringSelectMenuInteraction } from 'discord.js';

export default async (interaction: any) => {

    if (interaction.isStringSelectMenu()) {

        const i = interaction as StringSelectMenuInteraction;

        if (i.customId === 'itembuy') {

            const econame = await Flashcore.get(`${interaction.guild.id}-name`);
            const sign = await Flashcore.get(`${interaction.guild.id}-Sign`)
            const embed = new EmbedBuilder


            if (i.values.includes('item1')) {
                const num = 1

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }
            }

            if (i.values.includes('item2')) {
                const num = 2

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item3')) {
                const num = 3

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item4')) {
                const num = 4

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }


            if (i.values.includes('item5')) {
                const num = 5

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }


            if (i.values.includes('item6')) {
                const num = 6

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }


            if (i.values.includes('item7')) {
                const num = 7

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item8')) {
                const num = 8

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }


            if (i.values.includes('item9')) {
                const num = 9

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item10')) {
                const num = 10

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item11')) {
                const num = 11

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }
            }

            if (i.values.includes('item12')) {
                const num = 12

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item13')) {
                const num = 13

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item14')) {
                const num = 14

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item15')) {
                const num = 15

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item16')) {
                const num = 16

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item17')) {
                const num = 17

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item18')) {
                const num = 18

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item19')) {
                const num = 19

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item20')) {
                const num = 20

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item21')) {
                const num = 21

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item22')) {
                const num = 22

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item23')) {
                const num = 23

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item24')) {
                const num = 24

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }


            if (i.values.includes('item25')) {
                const num = 25

                const member = interaction.member as GuildMember;
                const Name = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Name`);
                const Role = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Role`);
                const Cost = await Flashcore.get<number>(`${interaction.guild.id}-Shop-Item${num}-cost`);
                const itemimage = await Flashcore.get<string>(`${interaction.guild.id}-Shop-Item${num}-Image`);
                const itemdes = await Flashcore.get(`${interaction.guild.id}-Shop-Item${num}-Description`);
                const econame = await Flashcore.get(`${interaction.guild.id}-name`);
                const bid = await Flashcore.get<number>(`${interaction.guild.id}-Balance-Id`);
                const key = `${bid}-${interaction.user.id}-${interaction.guild.id}-balance`;
                const currentBalance = (await Flashcore.get<number>(key));
                const newBalance = currentBalance - Cost;
                const roleadd1 = interaction.guild.roles.cache.find((role: { name: unknown; }) => role.name === Role) as Role;



                if (currentBalance >= Cost) {

                    await member.roles.add(roleadd1)

                    await Flashcore.set(key, newBalance)

                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - You Have purchased "${Name}"`)
                        .setDescription(`${itemdes}`)
                        .setFields(
                            { name: `Item Name:`, value: `${Name}`, inline: true },
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: '\u200B', value: '\u200B' },
                            { name: `New Balance: `, value: `${sign}${newBalance}`, inline: true },
                            { name: `Old Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setImage(itemimage)
                        .setTimestamp()
                        .setFooter({ text: `Item ID: ${num}` });

                    return interaction.reply({ embeds: [embed] });

                } else {
                    embed.setColor(`DarkGrey`)
                        .setTitle(`${econame} - purchase Failed`)
                        .setDescription(`you dont have enough to buy ${Name}`)
                        .setFields(
                            { name: `Item Cost:`, value: `${sign}${Cost}`, inline: true },
                            { name: `Your Balance: `, value: `${sign}${currentBalance}`, inline: true },
                        )
                        .setTimestamp()

                    return interaction.reply({ embeds: [embed], ephemeral: true });
                }

            }

            if (i.values.includes('item26')) {
                embed.setColor(`Blurple`)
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