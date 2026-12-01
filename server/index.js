const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

const { Place, Stop } = require('./models');
const { places: seedPlaces, stopsByPlace } = require('./seedData');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// ---------------------------------------------------------------------------
// Database: MongoDB Atlas when MONGODB_URI is set, otherwise a clearly
// labelled DEV FALLBACK that serves the seed data from memory. In fallback
// mode, places/stops added through the forms live only until the server
// restarts — the README says so, and the /api/status response says so.
// ---------------------------------------------------------------------------
const useMongo = Boolean(process.env.MONGODB_URI);
let mongoReady = false;

// In-memory store for fallback mode (deep copy of the seed data).
let fallbackPlaces = seedPlaces.map((p, i) => ({
  _id: `seed-place-${i}`,
  ...p,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}));
let fallbackStops = [];
Object.entries(stopsByPlace).forEach(([placeName, stops]) => {
  const place = fallbackPlaces.find((p) => p.name === placeName);
  stops.forEach((s, i) => {
    fallbackStops.push({
      _id: `seed-stop-${placeName}-${i}`,
      placeId: place ? place._id : null,
      ...s,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  });
});

async function connectDb() {
  if (!useMongo) {
    console.log(
      'No MONGODB_URI set — running in DEV FALLBACK mode, serving seed data from memory. Set MONGODB_URI to use MongoDB Atlas.'
    );
    return;
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    mongoReady = true;
    console.log('Connected to MongoDB.');
  } catch (err) {
    console.error(
      'Could not connect to MongoDB — falling back to seed data. Error:',
      err.message
    );
  }
}

// ---------------------------------------------------------------------------
// Cloudinary: only configured when all three env vars are set. Photos are
// never stored in MongoDB — only the URL Cloudinary returns.
// ---------------------------------------------------------------------------
const cloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
);
if (cloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // Cloudinary free: max image 10 MB
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function placeWithStops(place, stops) {
  return { ...place, stops };
}

function toPlain(doc) {
  return doc && typeof doc.toObject === 'function' ? doc.toObject() : doc;
}

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
app.get('/api/status', (req, res) => {
  res.json({
    mode: useMongo && mongoReady ? 'mongodb' : 'dev-fallback',
    cloudinary: cloudinaryConfigured ? 'configured' : 'not-configured',
    note:
      useMongo && mongoReady
        ? 'Reading and writing MongoDB Atlas.'
        : 'DEV FALLBACK: serving seed data from memory. Additions are lost on restart. Set MONGODB_URI to persist.',
  });
});

app.get('/api/places', async (req, res) => {
  try {
    if (useMongo && mongoReady) {
      const places = await Place.find().sort({ createdAt: 1 }).lean();
      const stops = await Stop.find().lean();
      const counts = {};
      stops.forEach((s) => {
        const key = String(s.placeId);
        counts[key] = (counts[key] || 0) + 1;
      });
      return res.json(
        places.map((p) => ({ ...p, stopCount: counts[String(p._id)] || 0 }))
      );
    }
    return res.json(
      fallbackPlaces.map((p) => ({
        ...p,
        stopCount: fallbackStops.filter((s) => s.placeId === p._id).length,
      }))
    );
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get('/api/places/:id', async (req, res) => {
  try {
    if (useMongo && mongoReady) {
      const place = await Place.findById(req.params.id).lean();
      if (!place) return res.status(404).json({ error: 'Place not found' });
      const stops = await Stop.find({ placeId: place._id })
        .sort({ createdAt: 1 })
        .lean();
      return res.json(placeWithStops(place, stops));
    }
    const place = fallbackPlaces.find((p) => p._id === req.params.id);
    if (!place) return res.status(404).json({ error: 'Place not found' });
    const stops = fallbackStops.filter((s) => s.placeId === place._id);
    return res.json(placeWithStops(place, stops));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post('/api/places', async (req, res) => {
  const { name, region, country, description, coverImageUrl, googleMapsUrl } =
    req.body || {};
  if (!name || !String(name).trim()) {
    return res.status(400).json({ error: 'A place name is required.' });
  }
  try {
    if (useMongo && mongoReady) {
      const place = await Place.create({
        name: String(name).trim(),
        region: region || '',
        country: country || 'Kenya',
        description: description || '',
        coverImageUrl: coverImageUrl || '',
        googleMapsUrl: googleMapsUrl || '',
        isPlaceholder: false,
      });
      return res.status(201).json(toPlain(place));
    }
    const place = {
      _id: `local-place-${Date.now()}`,
      name: String(name).trim(),
      region: region || '',
      country: country || 'Kenya',
      description: description || '',
      coverImageUrl: coverImageUrl || '',
      googleMapsUrl: googleMapsUrl || '',
      isPlaceholder: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    fallbackPlaces.push(place);
    return res.status(201).json(place);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post('/api/places/:id/stops', async (req, res) => {
  const { title, location, googleMapsUrl, startDate, endDate, description, imageUrl } =
    req.body || {};
  if (!title || !String(title).trim()) {
    return res.status(400).json({ error: 'A stop title is required.' });
  }
  try {
    if (useMongo && mongoReady) {
      const place = await Place.findById(req.params.id);
      if (!place) return res.status(404).json({ error: 'Place not found' });
      const stop = await Stop.create({
        placeId: place._id,
        title: String(title).trim(),
        location: location || '',
        googleMapsUrl: googleMapsUrl || '',
        startDate: startDate || '',
        endDate: endDate || '',
        description: description || '',
        imageUrl: imageUrl || '',
      });
      return res.status(201).json(toPlain(stop));
    }
    const place = fallbackPlaces.find((p) => p._id === req.params.id);
    if (!place) return res.status(404).json({ error: 'Place not found' });
    const stop = {
      _id: `local-stop-${Date.now()}`,
      placeId: place._id,
      title: String(title).trim(),
      location: location || '',
      googleMapsUrl: googleMapsUrl || '',
      startDate: startDate || '',
      endDate: endDate || '',
      description: description || '',
      imageUrl: imageUrl || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    fallbackStops.push(stop);
    return res.status(201).json(stop);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Photo upload. When Cloudinary is configured, the file is uploaded there
// and only the returned URL is stored in MongoDB. When it is not
// configured, the endpoint answers 503 and the form falls back to pasting
// an image URL instead.
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!cloudinaryConfigured) {
    return res.status(503).json({
      error:
        'Photo upload is not configured — Cloudinary credentials are not set. Paste an image URL in the form instead.',
      code: 'CLOUDINARY_NOT_CONFIGURED',
    });
  }
  if (!req.file) {
    return res.status(400).json({ error: 'No image file was uploaded.' });
  }
  const stream = cloudinary.uploader.upload_stream(
    { folder: 'exciting-places' },
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      return res.json({ url: result.secure_url });
    }
  );
  stream.end(req.file.buffer);
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Places API listening on http://localhost:${PORT}`);
    console.log(
      `Mode: ${useMongo && mongoReady ? 'MongoDB' : 'dev-fallback (seed data)'}, Cloudinary: ${cloudinaryConfigured ? 'configured' : 'not configured'}`
    );
  });
});
