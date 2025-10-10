const { SlashCommandBuilder } = require('discord.js');
const Registration = require('../../models/registration');

module.exports = {
	cooldown: 5,
	data: new SlashCommandBuilder()
		.setName('register')
		.addStringOption((option) => option.setName('registration_id').setDescription('Your Registration ID').setRequired(true))
		.setDescription('Consumes an unsused Registration and grants you the Attendee role.'),
	async execute(interaction) {
		// Check if registration has been used
		// ...

		// Check if registration is valid
		const reg = Registration.findOne({ registrationId: interaction.options.getString('registration_id') });
		if (reg) {
			if (reg.used) {
				await interaction.reply({ content: 'This Registration ID has already been used. Please contact an organizer if you believe this is an error.',
					ephemeral: true });
				return;
			}
			else {
				// Grant the Attendee role
				const curUser = interaction.user;
				const roleId = interaction.guild.roles.cache.find((role) => role.name === 'Attendee').id;
				curUser.roles.add(roleId);
				// Mark registration as used
				Registration.save({ used: true });
			}
		}
		else {
			await interaction.reply({ content: 'Invalid Registration ID. Please check and try again.',
				ephemeral: true });
			return;
		}
	},
};