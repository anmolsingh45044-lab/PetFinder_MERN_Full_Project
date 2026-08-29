import mongoose from 'mongoose';

const sightingSchema = new mongoose.Schema({
  petName: { type: String, default: 'Unknown pet' },
  type: String,
  breed: String,
  colour: String,
  size: { type: String, enum: ['Small', 'Medium', 'Large'], default: 'Medium' },
  location: { type: String, required: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  seenAt: String,
  notes: String,
  image: String,
  imageSignature: String
}, { timestamps: true });

export default mongoose.model('Sighting', sightingSchema);
