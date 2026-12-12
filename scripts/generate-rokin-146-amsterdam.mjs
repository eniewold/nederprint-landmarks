// Rokin 146 · achterhuis
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175257",
  origin: [121296.03, 486784.51],
  groundHeight: 43.41,
  groundSamplePoints: [[4.14, 1.62], [3.44, 2.53], [3.43, -1.4], [2.74, 3.44], [1.96, -2.46], [0.5, -3.52]],
  groundNapM: 0.42,
  ring: [
    [3.466, 0.289],
    [1.275, 3.132],
    [-3.471, -0.281],
    [-1.119, -3.018],
  ],
  parts: [
    {
      vertices: [
        [1.276, 3.137, -0.55],
        [3.467, 0.295, -0.55],
        [-1.117, -3.014, -0.55],
        [-3.469, -0.276, -0.55],
        [-2.542, -1.355, -0.55],
        [2.249, 1.874, -0.55],
        [2.249, 1.874, 8.379],
        [1.276, 3.137, 5.924],
        [3.467, 0.295, 5.437],
        [-3.469, -0.276, 6.189],
        [-2.542, -1.355, 8.37],
        [-1.117, -3.014, 5.162],
      ],
      faces: [
        [4, 3, 0],
        [2, 5, 1],
        [5, 2, 4],
        [5, 4, 0],
        [0, 7, 5],
        [6, 5, 7],
        [5, 6, 8],
        [8, 1, 5],
        [3, 9, 7],
        [7, 0, 3],
        [9, 3, 4],
        [4, 10, 9],
        [11, 2, 1],
        [1, 8, 11],
        [11, 4, 2],
        [4, 11, 10],
        [7, 9, 10],
        [10, 6, 7],
        [6, 10, 11],
        [11, 8, 6],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

const court = wall(3, 0);
court.opening(1.54, 1.18, 0.26, 3.18);
court.opening(3.83, 1.21, 1.02, 3.11);
court.bays(3, [[3.62, 5.37]], 0.51);
court.cornice(5.77, 0.19);

await save(
  "rokin-146-amsterdam",
  "Rokin 146 · achterhuis",
  "Klein achterhuis aan de binnenplaats van de bouwstrook achter Rokin 152.",
  [
    "https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-2/",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
