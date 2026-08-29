import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bell, HeartHandshake, IdCard, LifeBuoy, MapPin, PawPrint, Search, ShieldCheck, Users } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './styles.css';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

const demoPets = [
  { id: 'lost-001', name: 'Bruno', type: 'Dog', breed: 'Labrador', colour: 'Golden', size: 'Large', status: 'Lost', location: 'Dwarka Sector 10', lat: 28.5921, lng: 77.0460, lastSeen: '2026-08-27', microchipId: 'DL-PF-1042', imageSignature: 'golden-lab-face', vaccinations: ['Rabies', 'DHPP'], lifecycleEvents: ['Registered', 'Vaccinated', 'Lost report created'], image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80' },
  { id: 'lost-002', name: 'Milo', type: 'Cat', breed: 'Persian', colour: 'White', size: 'Small', status: 'Lost', location: 'Saket', lat: 28.5245, lng: 77.2066, lastSeen: '2026-08-28', microchipId: 'DL-PF-1188', imageSignature: 'white-persian', vaccinations: ['Rabies'], lifecycleEvents: ['Registered', 'Grooming record', 'Lost report created'], image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=900&q=80' },
  { id: 'adopt-001', name: 'Tara', type: 'Dog', breed: 'Indie', colour: 'Brown', size: 'Medium', status: 'Adoptable', location: 'Hauz Khas NGO', lat: 28.5494, lng: 77.2001, lastSeen: 'Available now', microchipId: 'NGO-HK-335', imageSignature: 'brown-indie', vaccinations: ['Rabies', 'Deworming'], lifecycleEvents: ['Rescued', 'Vaccinated', 'Ready for adoption'], image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80' }
];

const demoSightings = [
  { id: 's-001', petName: 'Unknown Labrador', type: 'Dog', breed: 'Labrador', colour: 'Golden', size: 'Large', location: 'Dwarka Sector 9', lat: 28.5867, lng: 77.0492, seenAt: '2026-08-28', imageSignature: 'golden-lab-face' },
  { id: 's-002', petName: 'White cat near market', type: 'Cat', breed: 'Persian', colour: 'White', size: 'Small', location: 'Saket Metro', lat: 28.5206, lng: 77.2015, seenAt: '2026-08-28', imageSignature: 'white-persian' }
];

const community = [
  { title: 'Golden Labrador seen near Sector 9', category: 'Alert', locality: 'Dwarka', verified: true },
  { title: 'Weekend adoption camp', category: 'Adoption', locality: 'Hauz Khas', verified: true },
  { title: 'Safe foster homes needed', category: 'Rescue', locality: 'Lajpat Nagar', verified: false }
];

const rescueCases = [
  { petName: 'Unknown Indie', location: 'Lajpat Nagar', urgency: 'High', status: 'Assigned', ngo: 'Blue Cross Delhi' },
  { petName: 'Injured kitten', location: 'Karol Bagh', urgency: 'Medium', status: 'Open', ngo: 'Pending NGO' }
];

const featureCards = [
  ['Pet social profiles', Users, 'Profile pages for pet parents, NGOs, shelters, and volunteers.'],
  ['Pet registration', IdCard, 'Digital identity with microchip ID, health notes, vaccine records, and lifecycle events.'],
  ['Lost-pet reporting', MapPin, 'Location-aware reports, sightings, live alerts, and map markers.'],
  ['Basic ML matching', Search, 'MERN-only score based on type, breed, colour, size, image signature, and distance.'],
  ['NGO rescue workflow', LifeBuoy, 'Open, assign, recover, and close rescue cases with urgency levels.'],
  ['Community safety', ShieldCheck, 'Verified posts, local alerts, and safer community coordination.']
];

function App() {
  const [view, setView] = useState('home');
  const [pets, setPets] = useState(demoPets);
  const [sightings, setSightings] = useState(demoSightings);
  const lostPets = pets.filter((pet) => pet.status === 'Lost');
  const adoptablePets = pets.filter((pet) => pet.status === 'Adoptable');

  return (
    <main>
      <Navbar view={view} setView={setView} />
      {view === 'home' && <Home setView={setView} pets={pets} />}
      {view === 'lost' && <LostFound pets={lostPets} sightings={sightings} setSightings={setSightings} />}
      {view === 'adopt' && <Adoption pets={adoptablePets} />}
      {view === 'community' && <Community />}
      {view === 'rescue' && <Rescue />}
      {view === 'report' && <ReportForm onAdd={(pet) => setPets([{ ...pet, id: crypto.randomUUID(), status: 'Lost', lifecycleEvents: ['Registered', 'Lost report created'] }, ...pets])} />}
      <Footer />
    </main>
  );
}

function Navbar({ view, setView }) {
  const items = [['home', 'Home'], ['lost', 'Lost & Found'], ['adopt', 'Adoption'], ['community', 'Community'], ['rescue', 'Rescue'], ['report', 'Report']];
  return (
    <header className="nav">
      <button className="brand" onClick={() => setView('home')}><PawPrint size={26} /> PetFinder</button>
      <nav>{items.map(([id, label]) => <button key={id} className={view === id ? 'active' : ''} onClick={() => setView(id)}>{label}</button>)}</nav>
    </header>
  );
}

function Home({ setView, pets }) {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">MERN pet safety platform</p>
          <h1>Find lost pets, register pet identities, and coordinate rescue in one place.</h1>
          <p className="lead">A deployable PetFinder MVP with social profiles, digital pet IDs, lost-pet reports, adoption listings, NGO workflows, community alerts, and basic machine learning.</p>
          <div className="actions">
            <button className="primary" onClick={() => setView('report')}><MapPin size={18} /> Report lost pet</button>
            <button className="secondary" onClick={() => setView('lost')}><Search size={18} /> Match sightings</button>
          </div>
        </div>
        <div className="hero-photo"><img src={pets[0].image} alt="Golden dog" /></div>
      </section>
      <section className="stats">
        <Stat icon={<IdCard />} value="Digital ID" label="Pet profile and lifecycle" />
        <Stat icon={<Bell />} value="Local" label="Community alerts" />
        <Stat icon={<ShieldCheck />} value="MERN" label="Node-based ML scoring" />
      </section>
      <section className="section"><h2>Complete feature set</h2><div className="feature-grid">{featureCards.map(([title, Icon, body]) => <article key={title} className="feature"><Icon /><h3>{title}</h3><p>{body}</p></article>)}</div></section>
      <PetGrid title="Recent pet profiles" pets={pets} />
    </>
  );
}

function Stat({ icon, value, label }) {
  return <article><span>{icon}</span><strong>{value}</strong><p>{label}</p></article>;
}

function PetGrid({ title, pets }) {
  return <section className="section"><h2>{title}</h2><div className="grid">{pets.map((pet) => <PetCard key={pet.id} pet={pet} />)}</div></section>;
}

function PetCard({ pet }) {
  return (
    <article className="card">
      <img src={pet.image} alt={pet.name} />
      <div className="card-body">
        <span className={`badge ${pet.status.toLowerCase()}`}>{pet.status}</span>
        <h3>{pet.name}</h3>
        <p>{pet.breed} - {pet.colour} - {pet.size}</p>
        <small><MapPin size={14} /> {pet.location}</small>
        <div className="identity"><strong>ID:</strong> {pet.microchipId || 'Not added'}<br /><strong>Care:</strong> {(pet.vaccinations || []).join(', ') || 'Pending'}</div>
      </div>
    </article>
  );
}

function LostFound({ pets, sightings, setSightings }) {
  const [selected, setSelected] = useState(sightings[0]);
  const matches = useMemo(() => selected ? pets.map((pet) => ({ pet, result: scoreMatch(pet, selected) })).sort((a, b) => b.result.score - a.result.score) : [], [selected, pets]);

  React.useEffect(() => {
    const existing = document.getElementById('map');
    if (!existing) return;
    const map = L.map('map', { scrollWheelZoom: false }).setView([28.6139, 77.2090], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map);
    pets.forEach((pet) => L.circleMarker([pet.lat, pet.lng], { radius: 10, color: '#ff7a6b', fillColor: '#ff7a6b', fillOpacity: 0.85 }).addTo(map).bindPopup(`<b>${pet.name}</b><br>${pet.location}`));
    sightings.forEach((sighting) => L.circleMarker([sighting.lat, sighting.lng], { radius: 9, color: '#4da8da', fillColor: '#4da8da', fillOpacity: 0.85 }).addTo(map).bindPopup(`<b>${sighting.petName}</b><br>${sighting.location}`));
    return () => map.remove();
  }, [pets, sightings]);

  return (
    <section className="section map-page">
      <div className="section-head"><h2>Lost pet map and ML matching</h2><p>Coral pins are lost reports. Blue pins are sightings. The match score is a basic ML-style weighted model implemented in Node.</p></div>
      <div id="map" className="map"></div>
      <div className="workspace">
        <div className="panel">
          <h3>Sightings</h3>
          {sightings.map((sighting) => <button className="row-button" key={sighting.id} onClick={() => setSelected(sighting)}>{sighting.petName}<span>{sighting.location}</span></button>)}
          <button className="secondary wide" onClick={() => setSightings([{ id: crypto.randomUUID(), petName: 'New Delhi sighting', type: 'Dog', breed: 'Labrador', colour: 'Golden', size: 'Large', location: 'Rajouri Garden', lat: 28.6425, lng: 77.1200, seenAt: 'Today', imageSignature: 'golden-lab-face' }, ...sightings])}>Add demo sighting</button>
        </div>
        <div className="match-panel">
          <h3>Match ranking for {selected?.petName}</h3>
          {matches.map(({ pet, result }) => <p key={pet.id}><strong>{pet.name}</strong><span>{result.score}% - {result.distanceKm} km</span></p>)}
        </div>
      </div>
    </section>
  );
}

function scoreMatch(pet, sighting) {
  let score = 18;
  if (pet.type === sighting.type) score += 12;
  if (pet.breed === sighting.breed) score += 22;
  if (pet.colour === sighting.colour) score += 18;
  if (pet.size === sighting.size) score += 12;
  if (pet.imageSignature && pet.imageSignature === sighting.imageSignature) score += 12;
  const distanceKm = Math.hypot(pet.lat - sighting.lat, pet.lng - sighting.lng) * 111;
  score += distanceKm <= 1 ? 6 : distanceKm <= 3 ? 4 : distanceKm <= 6 ? 2 : 0;
  return { score: Math.min(99, Math.round(score)), distanceKm: distanceKm.toFixed(1) };
}

function Adoption({ pets }) {
  return (
    <>
      <PetGrid title="Adoption hub" pets={pets} />
      <section className="section"><h2>Adoption application</h2><form><input placeholder="Applicant name" /><input placeholder="Phone" /><select><option>Apartment</option><option>Independent house</option></select><input placeholder="Pet care experience" /><button className="primary"><HeartHandshake size={18} /> Submit application</button></form></section>
    </>
  );
}

function Community() {
  return <section className="section"><h2>Pet-parent community</h2><div className="grid">{community.map((post) => <article className="panel" key={post.title}><span className={`badge ${post.verified ? 'adoptable' : 'lost'}`}>{post.verified ? 'Verified' : 'Needs review'}</span><h3>{post.title}</h3><p>{post.category} - {post.locality}</p></article>)}</div></section>;
}

function Rescue() {
  return <section className="section"><h2>NGO rescue workflow</h2><div className="grid">{rescueCases.map((item) => <article className="panel" key={item.petName}><span className="badge lost">{item.urgency}</span><h3>{item.petName}</h3><p>{item.location}</p><p>{item.status} - {item.ngo}</p></article>)}</div></section>;
}

function ReportForm({ onAdd }) {
  const [form, setForm] = useState({ name: '', type: 'Dog', breed: '', colour: '', size: 'Medium', location: '', lat: 28.6139, lng: 77.2090, lastSeen: '', microchipId: '', imageSignature: '', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80' });
  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  async function submit(event) {
    event.preventDefault();
    onAdd(form);
    try { await fetch(`${API_BASE}/pets`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, status: 'Lost' }) }); } catch {}
  }
  return (
    <section className="section form-section">
      <h2>Register and report a pet</h2>
      <form onSubmit={submit}>
        {['name', 'breed', 'colour', 'location', 'lastSeen', 'microchipId', 'imageSignature'].map((field) => <input key={field} name={field} placeholder={field} value={form[field]} onChange={update} required={field !== 'microchipId' && field !== 'imageSignature'} />)}
        <select name="type" value={form.type} onChange={update}><option>Dog</option><option>Cat</option><option>Bird</option></select>
        <select name="size" value={form.size} onChange={update}><option>Small</option><option>Medium</option><option>Large</option></select>
        <button className="primary"><PawPrint size={18} /> Save pet report</button>
      </form>
    </section>
  );
}

function Footer() {
  return <footer>PetFinder MERN MVP - Vercel frontend - Render backend - Basic Node ML</footer>;
}

createRoot(document.getElementById('root')).render(<App />);
