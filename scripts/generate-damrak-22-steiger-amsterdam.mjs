// Damrak 22 · Steigerhuis
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Losse kiosk op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012178821",
  origin: [121675.64, 487706.1],
  groundHeight: 42.94,
  groundSamplePoints: [[5.28, -3.05], [4.62, -3.85], [3.95, -4.64], [4.19, 0.37], [3.2, -1.32], [2.54, -2.12]],
  groundNapM: -0.05,
  ring: [
    [-4.619, 1.743],
    [2.544, -4.227],
    [4.615, -1.741],
    [-2.548, 4.229],
  ],
  parts: [
    {
      vertices: [
        [-2.548, 4.232, -0.55],
        [4.616, -1.738, -0.55],
        [2.545, -4.225, -0.55],
        [-4.619, 1.745, -0.55],
        [2.545, -4.225, 3.226],
        [4.616, -1.738, 3.198],
        [-4.619, 1.745, 3.221],
        [-2.548, 4.232, 3.193],
      ],
      faces: [
        [3, 1, 2],
        [1, 3, 0],
        [1, 5, 2],
        [4, 2, 5],
        [6, 3, 2],
        [2, 4, 6],
        [7, 0, 3],
        [3, 6, 7],
        [0, 7, 1],
        [5, 1, 7],
        [6, 4, 5],
        [5, 7, 6],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

for (let i = 0; i < 4; i++) {
  const face = wall(i, (i + 1) % 4);
  const count = i % 2 ? 2 : 5;
  for (let j = 0; j < count; j++) {
    const x = (j + 0.5) * face.width / count;
    const door = i === 2 && j === 0;
    face.opening(x, 0.64 * face.width / count, door ? 0.79 : 1.43, 2.97, 0.21);
  }
  face.cornice(3.26, 0.2);
}
wall(3, 0).band(0.24, 2.99, 1.14, 1.43, 0.33);
wall(0, 1).gable(4.67, 2.01, 3.12, 4.39, "tuit", 0.54);

await save(
  "damrak-22-steiger-amsterdam",
  "Damrak 22 · Steigerhuis",
  "Paviljoen met een loket aan de kadezijde, lage borstwering, zijdeur en een opbouw midden op het dak.",
  [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://rederijplas.nl/",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
