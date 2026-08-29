import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  breed: { type: String, required: true },
  colour: { type: String, required: true },
  size: { type: String, enum: ['Small', 'Medium', 'Large'], default: 'Medium' },
  status: { type: String, enum: ['Lost', 'Found', 'Adoptable'], default: 'Lost' },
  location: { type: String, required: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  lastSeen: String,
  description: String,
  image: String,
  imageSignature: String,
  microchipId: String,
  vaccinations: [String],
  medicalNotes: String,
  lifecycleEvents: [{
    label: String,
    date: String,
    notes: String
  }],
  contactName: String,
  contactPhone: String
}, { timestamps: true });

export default mongoose.model('Pet', petSchema);
