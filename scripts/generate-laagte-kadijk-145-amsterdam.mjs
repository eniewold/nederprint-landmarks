// Laagte Kadijk 145 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181549",
  origin: [122819.01,486888.92],
  groundHeight: 43.753,
  groundSamplePoints: [[3.313,5.718],[4.642,4.944],[1.985,6.492],[3.842,6.625]],
  groundNapM: 0.763,
  parts: [
  {
    vertices: [
      [0.039,-6.097,-0.55],
      [-5.29,-3.027,-0.55],
      [-0.026,6.097,-0.55],
      [5.289,3.002,-0.55],
      [-5.29,-3.027,15.892],
      [0.039,-6.097,15.909],
      [5.289,3.002,15.523],
      [-0.026,6.097,15.505],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.291,3.004],[-0.023,6.099]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.21,0.643],[4.21,6.13,0.643],[7.34,9.26,0.643],[10.27,12.19,0.643],[13.2,15.13,0.643]],
    depth: 0.41,
    arch: 0,
    crown: 15.49,
    sill: false,
    ledge: 3.45,
  },
  {
    line: [[-5.287,-3.025],[0.041,-6.095]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.01,0.643],[4.2,6.19,0.643],[7.2,9.2,0.643],[10.21,12.2,0.643],[13.21,15.21,0.643]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-145-amsterdam",
  name: "Laagte Kadijk 145 (Amsterdam)",
  description: "Laagte Kadijk 145 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01684/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
