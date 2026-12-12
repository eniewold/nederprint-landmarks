// Damrak · Steiger bij de Beurs
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Losse kiosk op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012252174",
  origin: [121631.26, 487657.41],
  groundHeight: 42.94,
  groundSamplePoints: [[5.41, -3.16], [4.8, -3.9], [4.19, -4.65], [4.21, 0.26], [3.33, -1.45], [2.72, -2.19]],
  groundNapM: -0.05,
  ring: [
    [2.805, -4.206],
    [4.713, -1.885],
    [-2.8, 4.209],
    [-4.708, 1.889],
  ],
  parts: [
    {
      vertices: [
        [-4.708, 1.892, -0.55],
        [-2.799, 4.212, -0.55],
        [4.714, -1.883, -0.55],
        [2.805, -4.204, -0.55],
        [4.714, -1.883, 3.828],
        [-2.799, 4.212, 3.847],
        [2.805, -4.204, 3.857],
        [-4.708, 1.892, 3.876],
      ],
      faces: [
        [3, 1, 2],
        [1, 3, 0],
        [1, 5, 4],
        [4, 2, 1],
        [2, 4, 3],
        [6, 3, 4],
        [6, 0, 3],
        [0, 6, 7],
        [5, 1, 0],
        [0, 7, 5],
        [6, 4, 5],
        [5, 7, 6],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

for (const i of [1, 3]) {
  const side = wall(i, (i + 1) % 4);
  side.bays(6, [[1.45, 3.46]], 0.62);
  side.cornice(3.85, 0.21);
  side.cornice(0.81, 0.18);
}
wall(0, 1).opening(1.49, 1.34, 0.78, 3.41, 0.29);
wall(2, 3).opening(1.51, 1.74, 1.49, 3.43, 0.32);

await save(
  "damrak-steiger-beurs-amsterdam",
  "Damrak · Steiger bij de Beurs",
  "Laag langwerpig steigergebouw bij de zuidelijke aanlegplaats met een gesloten plint en doorlopende vensterstroken.",
  [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
