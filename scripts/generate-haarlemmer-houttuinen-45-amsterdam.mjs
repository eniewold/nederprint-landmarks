// Haarlemmer Houttuinen 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179738",
  origin: [121212.95,488275.82],
  groundHeight: 44.951,
  groundSamplePoints: [[-5.333,-5.71],[-6.679,-4.442],[-3.987,-6.979],[-6.053,-6.475]],
  groundNapM: 1.961,
  parts: [
  {
    vertices: [
      [-1.714,-7.272,-0.55],
      [-7.099,-2.198,-0.55],
      [1.8,7.284,-0.55],
      [7.062,2.203,-0.55],
      [-7.099,-2.198,13.731],
      [-1.714,-7.272,13.719],
      [7.062,2.203,13.673],
      [1.8,7.284,13.685],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.06,2.21],[1.799,7.29]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.708],[4.42,6.6,0.65],[7.61,9.8,0.65],[10.81,13.0,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.64,
    sill: false,
    ledge: 3.75,
  },
  {
    line: [[-7.1,-2.191],[-1.715,-7.265]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.24,0.567],[4.43,6.62,0.567],[7.63,9.83,0.567],[10.84,13.04,0.567]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmer-houttuinen-45-amsterdam",
  name: "Haarlemmer Houttuinen 45 (Amsterdam)",
  description: "Haarlemmer Houttuinen 45 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02480/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003779?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
