// Singel · Oostelijk kadehuis
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Klein gebouw op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012179484",
  origin: [121433.85, 488024.8],
  groundHeight: 45.58,
  groundSamplePoints: [[3.36, 0.68], [1.99, 2.03], [0.63, 3.37], [-2.43, 3.72], [-3.09, 3.04], [-3.76, 2.36]],
  groundNapM: 2.59,
  ring: [
    [1.096, -3.16],
    [3.183, -1.033],
    [-1.087, 3.158],
    [-3.175, 1.032],
  ],
  parts: [
    {
      vertices: [
        [-3.174, 1.027, -0.55],
        [-1.087, 3.153, -0.55],
        [3.184, -1.038, -0.55],
        [1.096, -3.165, -0.55],
        [3.184, -1.038, 2.991],
        [-1.087, 3.153, 2.934],
        [1.096, -3.165, 2.899],
        [-3.174, 1.027, 2.842],
      ],
      faces: [
        [3, 1, 2],
        [1, 3, 0],
        [1, 5, 2],
        [4, 2, 5],
        [2, 4, 6],
        [6, 3, 2],
        [7, 0, 3],
        [3, 6, 7],
        [7, 1, 0],
        [1, 7, 5],
        [6, 4, 5],
        [5, 7, 6],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

const street = wall(1, 2);
street.opening(2.98, 4.93, 0.53, 2.45, 0.16);
street.band(0.31, 5.65, 0.48, 0.61, 0.14);
wall(0, 1).opening(1.43, 1.71, 0.21, 2.4, 0.14);
wall(2, 3).opening(1.44, 1.28, 0.1, 2.4, 0.14);
for (let i = 0; i < 4; i++) wall(i, (i + 1) % 4).cornice(2.81, 0.14);

await save(
  "singel-kadehuis-oost-amsterdam",
  "Singel · Oostelijk kadehuis",
  "Langwerpig huisje aan de kop van het Singel. Op de straatzijde liggen brede gesloten luiken onder een iets uitstekende dakrand.",
  [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01050/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01055/equirectangular/panorama_2000.jpg",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
