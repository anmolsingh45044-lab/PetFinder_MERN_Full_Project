import RescueCase from '../models/RescueCase.js';

const demoCases = [
  { petName: 'Unknown Indie', species: 'Dog', location: 'Lajpat Nagar', urgency: 'High', status: 'Assigned', assignedTo: 'Blue Cross Delhi' },
  { petName: 'Injured kitten', species: 'Cat', location: 'Karol Bagh', urgency: 'Medium', status: 'Open' }
];

export async function listRescueCases(_req, res) {
  try {
    const cases = await RescueCase.find().sort({ createdAt: -1 });
    res.json(cases.length ? cases : demoCases);
  } catch {
    res.json(demoCases);
  }
}

export async function createRescueCase(req, res) {
  try {
    const rescueCase = await RescueCase.create(req.body);
    req.app.get('io').emit('rescue:created', rescueCase);
    res.status(201).json(rescueCase);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
