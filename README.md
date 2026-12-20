# GRAVIX HOME

**3D Architecture & Furniture Experience**

GRAVIX HOME is a mobile-friendly architecture and furniture showroom prototype.

## Current build
- Full-house 3D architectural model rather than a single-room demo
- Rotatable exterior view with zoom controls
- Open-house/dollhouse view with removable roof
- Focus views for the living room, kitchen and bedrooms
- Interior partitions, windows, entrance, doors, furniture, bathroom fittings and lighting
- Garden, landscaping, walkway and driveway
- Furniture catalogue with category filters
- Shopping bag and email enquiry handoff (no payment processing)

## Run in Acode
1. Open or clone this repository in Acode.
2. Keep `index.html`, `style.css`, and `house.js` in the same folder.
3. Open `index.html` and use Acode Preview.
4. Keep an internet connection for the Three.js CDN, Google Fonts and remote catalogue photography.

## Controls
- Drag to rotate the house; pinch to zoom on a touchscreen.
- Choose Exterior, Open house, Living, Kitchen or Bedrooms.
- Hide roof / Show roof reveals or covers the interior.
- Reset view returns to the exterior.

## Important limitations
This is an early procedural 3D prototype, not yet a photorealistic architectural visualization. The current model uses generated geometry and basic materials. It does not yet provide true first-person walking between rooms, detailed photorealistic textures, realistic asset models, floor-plan measurements, or live product inventory. Those are the next development stages and need real visual testing on a device before being described as complete.

Product names and UGX prices are sample catalogue data. The enquiry bag does not collect payment or store orders.

## Stack
HTML · CSS · JavaScript · Three.js (CDN)
