import mongoose from 'mongoose';

const adoptionApplicationSchema = new mongoose.Schema({
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet' },
  petName: String,
  applicantName: { type: String, required: true },
  applicantPhone: { type: String, required: true },
  homeType: String,
  experience: String,
  status: { type: String, enum: ['Submitted', 'Review', 'Approved', 'Rejected'], default: 'Submitted' }
}, { timestamps: true });

export default mongoose.model('AdoptionApplication', adoptionApplicationSchema);
