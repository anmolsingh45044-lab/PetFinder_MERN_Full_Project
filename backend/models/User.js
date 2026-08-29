import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['pet_parent', 'ngo', 'shelter', 'volunteer', 'admin'], default: 'pet_parent' },
  city: { type: String, default: 'Delhi' },
  locality: String,
  phone: String,
  bio: String
}, { timestamps: true });

export default mongoose.model('User', userSchema);
