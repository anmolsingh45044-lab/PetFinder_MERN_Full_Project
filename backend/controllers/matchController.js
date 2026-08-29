import Pet from '../models/Pet.js';
import Sighting from '../models/Sighting.js';
import { predictPetMatch } from '../ml/basicMatcher.js';

export async function rankMatches(req, res) {
  const { lostReportId } = req.params;
  const lostPet = await Pet.findById(lostReportId);
  if (!lostPet) return res.status(404).json({ message: 'Lost report not found' });

  const sightings = await Sighting.find().sort({ createdAt: -1 }).limit(25);
  const matches = sightings
    .map((sighting) => ({ sighting, ...predictPetMatch(lostPet, sighting) }))
    .sort((a, b) => b.probability - a.probability);
  res.json({ model: 'basic-mern-ml', matches });
}
