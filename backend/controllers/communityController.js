import CommunityPost from '../models/CommunityPost.js';

const demoPosts = [
  { authorName: 'Dwarka Pet Parents', category: 'alert', title: 'Golden Labrador seen near Sector 9', body: 'Volunteer verified a calm golden dog near the park gate.', locality: 'Dwarka', safetyVerified: true },
  { authorName: 'Hauz Khas Shelter', category: 'adoption', title: 'Weekend adoption camp', body: 'Three vaccinated Indies are ready for home visits.', locality: 'Hauz Khas', safetyVerified: true }
];

export async function listPosts(_req, res) {
  try {
    const posts = await CommunityPost.find().sort({ createdAt: -1 });
    res.json(posts.length ? posts : demoPosts);
  } catch {
    res.json(demoPosts);
  }
}

export async function createPost(req, res) {
  try {
    const post = await CommunityPost.create(req.body);
    req.app.get('io').emit('community:post', post);
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
