import type { Executor } from '../db';
import { businessLocations } from '../schemas/setting';

const data = [
	{
		id: 1,
		name: 'Purwokerto',
		country: 'Indonesia',
		state: 'Jawa Tengah',
		city: 'Purwokerto',
		zipCode: '53111',
		landmark: 'Alun-Alun Purwokerto',
	},
];

export async function insertBusinessLocation(tx: Executor) {
	try {
		console.log('Insert business locations...');

		await tx.insert(businessLocations).values(data).onConflictDoNothing();

		console.log('Insert business locations successfully');
	} catch (e) {
		console.error('Failed to insert business locations', e);
	}
}
