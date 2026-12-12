// Stromarkt 1
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012171137",
  origin: [121450.57, 487989.45],
  groundHeight: 44.687,
  groundSamplePoints: [[-2.664, 3.477], [-0.888, 4.594], [-4.44, 2.361], [-2.105, 2.588]],
  groundNapM: 1.697,
  ring: [
    [2.165, 3.678],
    [-4.938, -0.787],
    [-4.34, -1.97],
    [-2.89, -1.19],
    [-1.678, -3.376],
    [4.174, -0.215],
  ],
  parts: [
    {
      vertices: [
        [-4.938, -0.793, -0.55],
        [2.166, 3.673, -0.55],
        [4.174, -0.221, -0.55],
        [-1.677, -3.382, -0.55],
        [-2.89, -1.195, -0.55],
        [-4.339, -1.975, -0.55],
        [2.98, 2.094, -0.55],
        [-2.684, -1.567, -0.55],
        [2.166, 3.673, 8.816],
        [-4.938, -0.793, 8.622],
        [-4.339, -1.975, 11.022],
        [-2.89, -1.195, 11.262],
        [4.174, -0.221, 8.403],
        [2.98, 2.094, 12.034],
        [-2.684, -1.567, 12.033],
        [-1.677, -3.382, 9.134],
      ],
      faces: [
        [7, 2, 3],
        [6, 7, 4],
        [4, 5, 0],
        [4, 1, 6],
        [7, 6, 2],
        [1, 4, 0],
        [0, 9, 1],
        [8, 1, 9],
        [9, 0, 5],
        [5, 10, 9],
        [10, 5, 4],
        [4, 11, 10],
        [6, 13, 12],
        [12, 2, 6],
        [15, 7, 3],
        [7, 15, 14],
        [11, 4, 7],
        [7, 14, 11],
        [12, 3, 2],
        [3, 12, 15],
        [1, 8, 6],
        [13, 6, 8],
        [15, 12, 13],
        [13, 14, 15],
        [11, 14, 8],
        [9, 10, 11],
        [13, 8, 14],
        [9, 11, 8],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

const front = wall(0, 1);
for (const x of [1.08, 3.55, 6.25]) {
  front.opening(x, 1.53, 0.21, 2.26, 0.37);
  front.opening(x, 1.39, 2.68, 4.69, 0.36);
  front.opening(x, 1.39, 5.19, 7.18, 0.36);
}
for (const z of [3.65, 6.32]) front.opening(7.84, 0.65, z - 0.43, z + 0.43, 0.21, 0.28);
front.band(0.15, 8.06, 2.27, 2.52, 0.19);
front.cornice(8.43);
front.gable(5.45, 1.74, 9.23, 10.71, "hals", 0.53);

await save(
  "stromarkt-1-amsterdam",
  "Stromarkt 1",
  "Drielaags pand met drie vensterassen, twee kleine zijlichten, een daklijst en een terugliggende dakkapel in het pannendak.",
  [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01062/equirectangular/panorama_4000.jpg",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
