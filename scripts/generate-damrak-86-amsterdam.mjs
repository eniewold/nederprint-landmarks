// Damrak 86
// Lokale meters in RD-assen. Bewerkte vlakken van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012179225",
  origin: [121414.59, 487467.84],
  groundHeight: 44.24,
  groundSamplePoints: [[5.43, -1.78], [4.59, -2.9], [3.75, -4.02]],
  groundNapM: 1.25,
  ring: [
    [-3.579, 3.772],
    [-4.697, 0.332],
    [2.2, -3.84],
    [4.82, -0.34],
  ],
  parts: [
    {
      vertices: [
        [-4.696, 0.318, -0.55],
        [-3.578, 3.758, -0.55],
        [4.821, -0.355, -0.55],
        [2.2, -3.855, -0.55],
        [-3.578, 3.758, 15.788],
        [-4.696, 0.318, 15.657],
        [4.821, -0.355, 15.663],
        [2.2, -3.855, 15.525],
      ],
      faces: [
        [0, 1, 2],
        [2, 3, 0],
        [5, 1, 0],
        [1, 5, 4],
        [1, 4, 6],
        [6, 2, 1],
        [7, 0, 3],
        [0, 7, 5],
        [2, 6, 7],
        [7, 3, 2],
        [4, 5, 6],
        [7, 6, 5],
      ],
    },
  ],
};

const { wall, save } = rokinBuilding(survey);

const front = wall(2, 3);
front.shop(2, 4.58, 0);
front.bays(3, [[5.06, 7.71], [8.58, 11.02], [11.88, 14.56]], 0.63);
front.cornice(15.51);
front.gable(2.17, 2.15, 15.29, 17.42, "hals", 0.4);
wall(0, 1).bays(2, [[1.22, 3.63], [5.1, 7.63], [8.75, 11.22]], 0.49);

await save(
  "damrak-86-amsterdam",
  "Damrak 86",
  "Donkere lijstgevel met hoge winkelpui, drie smalle assen en een kleine bekroning boven de lijst.",
  [
    "https://mforamsterdam.com/nl/damrak/",
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
);
