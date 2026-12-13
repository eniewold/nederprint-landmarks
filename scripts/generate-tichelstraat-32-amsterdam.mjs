// Tichelstraat 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173065",
  origin: [120519.1,487980.12],
  groundHeight: 43.486,
  groundSamplePoints: [[9.156,3.106],[9.521,2.116],[8.791,4.096],[10.141,3.47]],
  groundNapM: 0.496,
  parts: [
  {
    vertices: [
      [7.158,4.621,-0.55],
      [8.619,0.66,-0.55],
      [-3.48,-3.029,-0.55],
      [-4.102,-1.045,-0.55],
      [-1.719,-0.318,-0.55],
      [-2.342,1.724,-0.55],
      [8.619,0.66,11.17],
      [7.158,4.621,11.215],
      [-2.342,1.724,11.132],
      [-1.719,-0.318,11.108],
      [-4.102,-1.045,11.087],
      [-3.48,-3.029,11.064],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [5,8,0],
      [7,0,8],
      [9,5,4],
      [5,9,8],
      [3,10,4],
      [9,4,10],
      [11,3,2],
      [3,11,10],
      [11,2,1],
      [1,6,11],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.62,0.659],[7.159,4.619]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,2.88,0.72],[3.51,5.07,0.65],[6.08,7.65,0.65],[8.89,10.45,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.14,
    sill: false,
    ledge: 3.12,
  },
  {
    line: [[-1.719,-0.318],[-4.102,-1.045]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.58,0.72],[3.77,5.31,0.65],[6.32,7.86,0.65],[8.87,10.41,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tichelstraat-32-amsterdam",
  name: "Tichelstraat 32 (Amsterdam)",
  description: "Tichelstraat 32 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00221/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005116?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
