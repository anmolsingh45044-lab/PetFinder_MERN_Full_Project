# Basic MERN ML Matching

`basicMatcher.js` is a lightweight Node.js matching model for the MERN MVP. It compares a lost report with sightings using type, breed, colour, size, approximate distance, and an optional image signature.

The model is intentionally simple:

- No Python service
- No extra ML hosting
- Easy to deploy inside the Express backend on Render
- Transparent scoring for a college/project demo

`delhi_pet_match_dataset_sample.csv` shows the kind of Delhi-only model data that would be collected and used to improve the matcher later.
