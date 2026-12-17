# Sun Explorer

## Run locally

No Node.js, Vite, install, or build step is required. With Python installed, run
`serve-local.bat` and open the page at `http://localhost:8000/`. The launcher
serves this folder on loopback and opens the game in your browser. Close the
server window to stop it.

The browser downloads Three.js from jsDelivr using the import map in
`index.html`. WebXR is a native browser API; use a WebXR-capable headset browser
and allow access to immersive VR. Browsers only expose WebXR on a secure origin,
and `localhost` is treated as secure.

## Controls

- **On foot / ship interior:** WASD to move, mouse or headset to look, E to use
  nearby doors and consoles.
- **Ship:** WASD to fly, Space / Ctrl to rise and descend, Shift to boost, B to
  toggle engines, V to toggle flight assist, G to toggle landing gear, and
  [ / ] to adjust throttle. C switches between cockpit and follow views.
- **Station:** Dock when the station guidance reaches docking range. Explore
  its concourse, habitat garden, medical bay, research labs, engineering,
  hydroponics, recreation areas, and command deck.
- **WebXR:** Use the VR button when available. The left controller thumbstick
  moves and the right thumbstick turns; the controller select action interacts.

## Project layout

- `src/main.js` contains the game loop, world simulation, input, and UI.
- `src/ship.js` builds the ship, cockpit displays, and walkable crew deck.
- `src/station.js` builds the orbital station, interiors, districts, and
  services.
