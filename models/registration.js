const mongoose = require('mongoose');

module.exports = {
	registrationSchema: new mongoose.Schema({
		registration_id: { type: String, required: true, unique: true },
		used: { type: Boolean, required: true, default: false },
		discord_id: { type: String, required: false, default: '' },
	}),
};