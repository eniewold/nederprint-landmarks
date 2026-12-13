// Lijndenstraat 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170786",
  origin: [123952.75,487114.4],
  groundHeight: 43.836,
  groundSamplePoints: [[3.772,3.752],[2.935,4.593],[4.61,2.91],[4.516,4.492]],
  groundNapM: 0.846,
  parts: [
  {
    vertices: [
      [-1.145,-4.489,-0.55],
      [-4.496,-1.123,-0.55],
      [1.14,4.485,-0.55],
      [4.491,1.117,-0.55],
      [-1.602,1.756,-0.55],
      [1.729,-1.63,-0.55],
      [1.729,-1.63,17.715],
      [4.491,1.117,14.366],
      [1.14,4.485,14.418],
      [-1.602,1.756,17.743],
      [-4.496,-1.123,13.331],
      [-1.145,-4.489,13.332],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [7,5,3],
      [5,7,6],
      [2,8,7],
      [7,3,2],
      [4,9,8],
      [8,2,4],
      [10,1,0],
      [0,11,10],
      [11,0,5],
      [5,6,11],
      [1,10,4],
      [9,4,10],
      [10,11,6],
      [6,9,10],
      [7,8,9],
      [9,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.49,1.116],[1.14,4.483]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.37,0.514],[5.02,7.42,0.514],[8.18,10.58,0.514],[11.48,13.87,0.514]],
    depth: 0.41,
    arch: 0,
    crown: 14.79,
    sill: true,
    ledge: 4.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijndenstraat-32-amsterdam",
  name: "Lijndenstraat 32 (Amsterdam)",
  description: "Lijndenstraat 32 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00417/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004182?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
