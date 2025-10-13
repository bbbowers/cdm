const { SlashCommandBuilder } = require('discord.js');
const { registrationSchema } = require('../../models/registration.js');
const mongoose = require('mongoose');
const Registration = mongoose.model('Registration', registrationSchema);

module.exports = {
	cooldown: 5,
	data: new SlashCommandBuilder()
		.setName('register')
		.addStringOption((option) => option.setName('registration_id').setDescription('Your Registration ID').setRequired(true))
		.setDescription('Consumes an unsused Registration and grants you the Attendee role.'),
	async execute(interaction) {
		console.log(interaction.user);
		console.log(`attempting to register ${interaction.options.getString('registration_id')}`);
		// Check if registration has been used
		// ...

		// Check if registration is valid
		const reg = await Registration.findOne({ registration_id: interaction.options.getString('registration_id') });
		console.log(reg);
		if (reg) {
			if (reg.used) {
				await interaction.reply({ content: 'This Registration ID has already been used. Please contact an organizer if you believe this is an error.',
					ephemeral: true });
				return;
			}
			else {
				try {
					// Grant the Attendee role
					const curUser = await interaction.guild.members.fetch(interaction.user.id);
					const roleId = interaction.guild.roles.cache.find((role) => role.name === 'Attendee').id;
					await curUser.roles.add(roleId);
					// Mark registration as used
					reg.used = true;
					reg.discord_id = interaction.user.username;
					await reg.save();
					console.log(`registered ${interaction.options.getString('registration_id')} to ${reg.discord_id}`);
					await interaction.reply({ content: 'Registration successful! You have been granted the Attendee role. Enjoy SUI/VRST 2025!', ephemeral: true });
					return;
				}
				catch (err) {
					console.error('Error marking registration as used:');
					console.error(err);
					await interaction.reply({ content: 'There was an error processing your registration. Please contact an organizer.', ephemeral: true });
					return;
				}

			}
		}
		else {
			await interaction.reply({ content: 'Invalid Registration ID. Please check and try again.',
				ephemeral: true });
			return;
		}
	},
};