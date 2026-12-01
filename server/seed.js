// Seed script: loads the seed places + Watamu stops into MongoDB.
// Requires MONGODB_URI in server/.env (or the environment).
//   cd server && npm run seed
// This wipes the places and stops collections first, then re-inserts
// the seed data — safe to re-run.

const mongoose = require('mongoose');
require('dotenv').config();

const { Place, Stop } = require('./models');
const { places, stopsByPlace } = require('./seedData');

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is not set. Copy server/.env.example to server/.env and fill it in.');
    process.exit(1);
  }
  await mongoose.connect(uri);
  console.log('Connected to MongoDB.');

  await Place.deleteMany({});
  await Stop.deleteMany({});

  for (const placeData of places) {
    const place = await Place.create(placeData);
    const stops = stopsByPlace[placeData.name] || [];
    for (const stopData of stops) {
      await Stop.create({ ...stopData, placeId: place._id });
    }
    console.log(`Seeded ${place.name}: ${stops.length} stop(s).`);
  }

  console.log('Done.');
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
