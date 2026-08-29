import mongoose from 'mongoose';

const rescueCaseSchema = new mongoose.Schema({
  petName: String,
  species: String,
  location: { type: String, required: true },
  lat: Number,
  lng: Number,
  urgency: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  notes: String,
  assignedTo: String,
  status: { type: String, enum: ['Open', 'Assigned', 'In rescue', 'Recovered', 'Closed'], default: 'Open' }
}, { timestamps: true });

export default mongoose.model('RescueCase', rescueCaseSchema);
