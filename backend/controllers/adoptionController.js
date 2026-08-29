import AdoptionApplication from '../models/AdoptionApplication.js';

export async function listApplications(_req, res) {
  try {
    const applications = await AdoptionApplication.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch {
    res.json([]);
  }
}

export async function createApplication(req, res) {
  try {
    const application = await AdoptionApplication.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
