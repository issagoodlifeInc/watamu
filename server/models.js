const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    region: { type: String, default: '' },
    country: { type: String, default: 'Kenya' },
    description: { type: String, default: '' },
    coverImageUrl: { type: String, default: '' },
    googleMapsUrl: { type: String, default: '' },
    // True until Lesley fills in real details/photos for the place.
    isPlaceholder: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const stopSchema = new mongoose.Schema(
  {
    placeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Place',
      required: true,
    },
    title: { type: String, required: true, trim: true },
    location: { type: String, default: '' },
    googleMapsUrl: { type: String, default: '' },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    description: { type: String, default: '' },
    // Either a full URL (e.g. a Cloudinary URL) or a local bundled
    // filename such as "turtlebay.jpg" for the seeded Watamu photos.
    imageUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

const Place = mongoose.model('Place', placeSchema);
const Stop = mongoose.model('Stop', stopSchema);

module.exports = { Place, Stop };
