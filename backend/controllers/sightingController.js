import Sighting from '../models/Sighting.js';

const demoSightings = [
  { petName: 'Unknown Labrador', breed: 'Labrador', colour: 'Golden', size: 'Large', location: 'Dwarka Sector 9', lat: 28.5867, lng: 77.0492, seenAt: '2026-08-28' },
  { petName: 'White cat near market', breed: 'Persian', colour: 'White', size: 'Small', location: 'Saket Metro', lat: 28.5206, lng: 77.2015, seenAt: '2026-08-28' }
];

export async function listSightings(_req, res) {
  try {
    const sightings = await Sighting.find().sort({ createdAt: -1 });
    res.json(sightings.length ? sightings : demoSightings);
  } catch {
    res.json(demoSightings);
  }
}

export async function createSighting(req, res) {
  try {
    const sighting = await Sighting.create(req.body);
    req.app.get('io').emit('sighting:created', sighting);
    res.status(201).json(sighting);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
