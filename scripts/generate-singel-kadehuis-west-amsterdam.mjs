// Singel · Westelijk kadehuis
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
// Klein gebouw op 1:100. De gegeorefereerde GLB blijft in meters.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rokinBuilding } = await import("./rokin-zuid.mjs");

const survey = {
  id: "0363100012179483",
  origin: [121425.86, 488024.43],
  groundHeight: 45.47,
  groundSamplePoints: [[2.9, 2.0], [2.05, 2.66], [-1.19, -3.32], [1.2, 3.31], [-2.04, -2.67], [-2.89, -2.01]],
  groundNapM: 2.48,
  ring: [
    [-2.546, -0.575],
    [0.108, -2.615],
    [2.553, 0.567],
    [-0.1, 2.606],
  ],
  parts: [
    {
      vertices: [
        [0.109, -2.621, -0.55],
        [-2.545, -0.581, -0.55],
        [-0.099, 2.6, -0.55],
        [2.554, 0.562, -0.55],
        [0.109, -2.621, 2.596],
        [2.554, 0.562, 2.623],
        [-0.099, 2.6, 2.267],
        [-2.545, -0.581, 2.24],
      ],
      faces: [
        [0, 1, 2],
        [2, 3, 0],
        [3, 5, 4],
        [4, 0, 3],
        [2, 6, 3],
        [5, 3, 6],
        [7, 2, 1],
        [2, 7, 6],
        [7, 1, 0],
        [0, 4, 7],
        [5, 6, 4],
        [7, 4, 6],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

wall(1, 2).opening(2.05, 2.68, 0.8, 2.06, 0.16);
wall(2, 3).opening(1.59, 1.28, 0.1, 2.07, 0.15);
wall(0, 1).opening(1.7, 1.63, 0.82, 2.07, 0.15);
wall(1, 2).cornice(2.54, 0.17);
wall(3, 0).cornice(2.22, 0.14);

await save(
  "singel-kadehuis-west-amsterdam",
  "Singel · Westelijk kadehuis",
  "Klein huisje naast de brug met licht hellend dak en een terugliggende deur en luik aan de kade.",
  [
    "https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_001513/equirectangular/panorama_2000.jpg",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
