// Oude Turfmarkt 122
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Losse kiosk op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012175263",
  origin: [121313.78, 486923.46],
  groundHeight: 44.65,
  groundSamplePoints: [[-0.54, 2.91], [-0.19, 2.96], [0.15, 3.02], [2.0, 1.44], [2.2, 0.47], [2.39, -0.5]],
  groundNapM: 1.66,
  ring: [
    [0.57, 1.72],
    [-1.22, 1.425],
    [-0.58, -1.6],
    [1.18, -1.31],
  ],
  parts: [
    {
      vertices: [
        [1.178, -1.32, -0.55],
        [-0.582, -1.611, -0.55],
        [-1.222, 1.415, -0.55],
        [0.568, 1.71, -0.55],
        [-0.582, -1.611, 2.987],
        [1.178, -1.32, 3.019],
        [0.568, 1.71, 3.051],
        [-1.222, 1.415, 3.018],
      ],
      faces: [
        [3, 1, 2],
        [1, 3, 0],
        [4, 1, 0],
        [0, 5, 4],
        [3, 6, 5],
        [5, 0, 3],
        [4, 2, 1],
        [2, 4, 7],
        [2, 7, 3],
        [6, 3, 7],
        [4, 5, 6],
        [6, 7, 4],
      ],
    },
  ],
};

const { wall, canopy, save } = rokinBuilding(survey);

const booth = wall(1, 2);
booth.opening(booth.width / 2, booth.width - 0.61, 0.92, 2.45, 0.31);
const door = wall(3, 0);
door.opening(door.width / 2, 0.91, 0.09, 2.48, 0.32);
for (let i = 0; i < 4; i++) wall(i, (i + 1) % 4).cornice(2.94, 0.21);
canopy([
  [121312.91, 486921.4], [121315.453, 486921.819], [121314.346, 486927.317],
  [121313.753, 486928.109], [121312.774, 486928.247], [121312.068, 486927.775],
  [121311.809, 486927.004],
], [121313.12, 486926.95]);

await save(
  "oude-turfmarkt-122-amsterdam",
  "Oude Turfmarkt 122",
  "Smalle kiosk langs de kade met een loket, dienstdeur en afgeronde luifel op een steun.",
  [
    "https://mforamsterdam.com/the-east-side-of-rokin/",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
