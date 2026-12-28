# Paseo Skate

A 3D San José State campus you can explore by skateboard, scooter, bike or on foot, in the browser. Fan-made and not affiliated with SJSU.

## Run it

There is no build step. Serve the folder and open it:

    python3 -m http.server 8000

Then go to http://localhost:8000. Three.js and the fonts load from the web, so you need a connection.

## Files

- `index.html`: page, start screen and styles
- `campus.js`: campus data, history notes with their sources, and picture slots
- `game.js`: the world, movement, graphics and map

## Real artwork

The murals, arch tiles and Tower Lawn monument are original stand-ins, because the real works belong to their artists: Rigo 23 (Victory Salute), Judy Baca (Arch of Dignity, Equality, and Justice), Francesca "ChiChai" Mateo (Filipino American History Mural) and Eric Vasquez (ArtBox). With permission, you can swap in real images. See `art/README.md`.

## Go live

1. Push to `main`.
2. In the repo, open Settings > Pages and set Source to GitHub Actions.
3. After that, every push to `main` updates the site, usually within a few minutes.

## Credits

Map data © OpenStreetMap contributors (ODbL). Other sources are listed on the start screen and in each story card.
