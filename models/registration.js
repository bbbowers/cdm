module.exports = (mongoose) =>{
	return mongoose.model('Registration', new mongoose.Schema({
		registration_id: { type: String, required: true, unique: true },
		used: { type: Boolean, required: true, default: false },
	}));
};