// Damrak 199 · Kadepaviljoen
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Losse kiosk op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012248843",
  origin: [121614.85, 487662.71],
  groundHeight: 44.02,
  groundSamplePoints: [[2.79, 2.67], [2.27, 3.1], [1.76, 3.53], [-1.01, 2.92], [-2.03, 1.7], [-3.05, 0.48]],
  groundNapM: 1.03,
  ring: [
    [2.593, 1.072],
    [0.6, 2.742],
    [-2.592, -1.069],
    [-0.611, -2.753],
  ],
  parts: [
    {
      vertices: [
        [-0.61, -2.751, -0.55],
        [-2.591, -1.066, -0.55],
        [0.601, 2.744, -0.55],
        [2.593, 1.074, -0.55],
        [-2.591, -1.066, 3.105],
        [-0.61, -2.751, 3.149],
        [2.593, 1.074, 3.176],
        [0.601, 2.744, 3.132],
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

const { wall, save } = rokinBuilding(survey);

for (let i = 0; i < 4; i++) {
  const face = wall(i, (i + 1) % 4);
  face.bays(i % 2 ? 3 : 1, [[0.92, 2.69]], 0.46);
  face.cornice(3.14, i === 1 ? 0.41 : 0.19);
}
wall(3, 0).opening(0.92, 0.89, 0.11, 2.68, 0.37);
wall(1, 2).band(0.21, 4.74, 0.69, 0.94, 0.24);

await save(
  "damrak-199-amsterdam",
  "Damrak 199 · Kadepaviljoen",
  "Rechthoekige kiosk aan de kade met drie panelen in de langsgevel en een breed loket onder de luifel.",
  [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
