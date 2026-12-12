// Hasselaerssteeg · Binnenhuis
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Klein gebouw op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012178329",
  origin: [121623.48, 487810.77],
  groundHeight: 45.04,
  groundSamplePoints: [[-1.3, 3.75], [-2.53, 2.95], [-3.75, 2.14]],
  groundNapM: 2.05,
  ring: [
    [3.459, -0.219],
    [0.13, 3.08],
    [-3.7, 0.56],
    [0.32, -3.3],
  ],
  parts: [
    {
      vertices: [
        [3.459, -0.216, -0.55],
        [0.32, -3.297, -0.55],
        [-3.699, 0.562, -0.55],
        [0.13, 3.082, -0.55],
        [1.403, 1.821, -0.55],
        [1.751, -1.893, -0.55],
        [-2.212, -0.866, -0.55],
        [0.13, 3.082, 9.373],
        [-3.699, 0.562, 9.42],
        [-2.212, -0.866, 11.751],
        [0.32, -3.297, 8.545],
        [1.403, 1.821, 10.05],
        [1.403, 1.821, 11.407],
        [-0.398, 0.482, 11.579],
        [3.459, -0.216, 7.307],
        [1.751, -1.893, 8.643],
      ],
      faces: [
        [5, 4, 0],
        [6, 5, 1],
        [3, 6, 2],
        [6, 3, 4],
        [6, 4, 5],
        [2, 8, 7],
        [7, 3, 2],
        [10, 6, 1],
        [6, 10, 9],
        [8, 2, 6],
        [6, 9, 8],
        [11, 12, 13],
        [4, 11, 14],
        [14, 0, 4],
        [14, 5, 0],
        [5, 14, 15],
        [3, 7, 4],
        [11, 4, 7],
        [12, 11, 7],
        [10, 1, 5],
        [5, 15, 10],
        [11, 13, 15],
        [15, 14, 11],
        [9, 13, 8],
        [7, 8, 13],
        [12, 7, 13],
        [13, 9, 10],
        [10, 15, 13],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

const back = wall(2, 3);
back.bays(2, [[1.09, 3.51], [4.27, 6.82], [7.58, 9.68]], 0.53);
back.cornice(10.08, 0.21);
wall(0, 1).opening(2.17, 1.41, 0.11, 3.22, 0.34);

await save(
  "hasselaerssteeg-binnenplaats-amsterdam",
  "Hasselaerssteeg · Binnenhuis",
  "Klein zelfstandig geregistreerd bouwdeel tussen de vleugels aan de Hasselaerssteeg. Smalle vensters liggen aan het binnenhof.",
  [
    "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00016/equirectangular/panorama_2000.jpg",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
