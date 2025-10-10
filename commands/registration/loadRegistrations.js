const mongoose = require('mongoose');
const Registration = require('../../models/registration.js');
const { dburi } = require('../../secrets.json');
const fs = require('node:fs');
const { parse } = require('csv-parse/sync');

main().catch((err) => console.log(err));

async function main() {
	const fp = process.argv[2];
	console.log(fp);
	mongoose.connect(dburi);
	const content = fs.readFile(fp);

	f = parse(content, { columns: true });

	for (const row of f) {
		console.log(row);
		//Registration.create({ registration_id: row.registration_id });
	}
}

