const mongoose = require('mongoose');
const { registrationSchema } = require('../models/registration.js');
const { dburi } = require('../secrets.json');
const fs = require('fs');
const { parse } = require('csv-parse/sync');

const Registration = mongoose.model('Registration', registrationSchema);

main().catch((err) => console.log(err));

async function main() {
	const fp = process.argv[2];
	console.log(fp);
	mongoose.connect(dburi);
	const content = fs.readFileSync(fp);

	f = parse(content, { columns: true });

	for (const row of f) {
		try {
			const cur = new Registration({ registration_id: row.registration_id, used: false });
			await cur.save();
		}
		catch (err) {
			console.error('Error adding registration:');
			console.error(err);
		}
	}

	Registration.find().then((res) => console.log(res));
}

