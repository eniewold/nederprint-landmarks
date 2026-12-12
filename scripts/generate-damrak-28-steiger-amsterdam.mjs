// Damrak 28 · Steigerhuis
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Losse kiosk op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012178823",
  origin: [121663.11, 487694.72],
  groundHeight: 42.94,
  groundSamplePoints: [[5.46, -3.37], [4.75, -4.23], [4.04, -5.1], [3.38, -1.65], [4.2, 0.24], [2.51, -2.9]],
  groundNapM: -0.05,
  ring: [
    [-2.676, -0.363],
    [2.594, -4.722],
    [4.825, -2.025],
    [-3.412, 4.789],
    [-5.037, 2.824],
    [-2.07, 0.37],
  ],
  parts: [
    {
      vertices: [
        [-5.036, 2.827, -0.55],
        [-3.411, 4.791, -0.55],
        [4.826, -2.022, -0.55],
        [2.594, -4.72, -0.55],
        [-2.675, -0.36, -0.55],
        [-2.07, 0.372, -0.55],
        [2.594, -4.72, 3.341],
        [4.826, -2.022, 3.199],
        [-2.07, 0.372, 3.347],
        [-2.675, -0.36, 3.386],
        [-5.036, 2.827, 3.372],
        [-3.411, 4.791, 3.268],
      ],
      faces: [
        [5, 1, 2],
        [5, 3, 4],
        [1, 5, 0],
        [3, 5, 2],
        [2, 7, 3],
        [6, 3, 7],
        [8, 5, 4],
        [4, 9, 8],
        [8, 0, 5],
        [0, 8, 10],
        [6, 4, 3],
        [4, 6, 9],
        [1, 11, 7],
        [7, 2, 1],
        [11, 1, 0],
        [0, 10, 11],
        [6, 7, 8],
        [8, 9, 6],
        [11, 10, 8],
        [11, 8, 7],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

wall(0, 1).bays(4, [[1.36, 3.11]], 0.50);
wall(1, 2).bays(2, [[1.39, 3.12]], 0.47);
wall(2, 3).bays(6, [[1.32, 2.97]], 0.51);
wall(3, 4).opening(1.23, 1.42, 1.37, 2.89, 0.31);
wall(4, 5).opening(1.16, 1.15, 0.75, 2.97, 0.34);
for (let i = 0; i < 2; i++) wall(i, i + 1).cornice(3.29, 0.18);
wall(2, 3).cornice(3.47, 0.42);
wall(3, 4).cornice(3.42, 0.65);
wall(4, 5).cornice(3.34, 0.25);

await save(
  "damrak-28-steiger-amsterdam",
  "Damrak 28 · Steigerhuis",
  "Asymmetrisch loketgebouw op de steiger. De inspringende zijwand en smalle achterkant volgen de knik in de plattegrond.",
  [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://rederijplas.nl/",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
