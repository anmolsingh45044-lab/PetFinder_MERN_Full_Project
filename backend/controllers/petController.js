import Pet from '../models/Pet.js';

const demoPets = [
  { name: 'Bruno', type: 'Dog', breed: 'Labrador', colour: 'Golden', size: 'Large', status: 'Lost', location: 'Dwarka Sector 10', lat: 28.5921, lng: 77.0460, lastSeen: '2026-08-27' },
  { name: 'Milo', type: 'Cat', breed: 'Persian', colour: 'White', size: 'Small', status: 'Lost', location: 'Saket', lat: 28.5245, lng: 77.2066, lastSeen: '2026-08-28' },
  { name: 'Tara', type: 'Dog', breed: 'Indie', colour: 'Brown', size: 'Medium', status: 'Adoptable', location: 'Hauz Khas NGO', lat: 28.5494, lng: 77.2001, lastSeen: 'Available now' }
];

export async function listPets(_req, res) {
  try {
    const pets = await Pet.find().sort({ createdAt: -1 });
    res.json(pets.length ? pets : demoPets);
  } catch {
    res.json(demoPets);
  }
}

export async function createPet(req, res) {
  try {
    const pet = await Pet.create(req.body);
    req.app.get('io').emit('pet:created', pet);
    res.status(201).json(pet);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function getPet(req, res) {
  const pet = await Pet.findById(req.params.id);
  if (!pet) return res.status(404).json({ message: 'Pet not found' });
  res.json(pet);
}
