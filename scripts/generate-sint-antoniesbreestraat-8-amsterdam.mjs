// Sint Antoniesbreestraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182774",
  origin: [121842.12,487216.19],
  groundHeight: 44.959,
  groundSamplePoints: [[4.063,-1.107],[4.183,-2.354],[3.943,0.141],[5.108,-1.006]],
  groundNapM: 1.969,
  parts: [
  {
    vertices: [
      [2.959,-3.731,-0.55],
      [-3.492,-0.436,-0.55],
      [-1.859,3.476,-0.55],
      [2.478,1.258,-0.55],
      [-2.796,1.231,-0.55],
      [2.692,-0.96,-0.55],
      [-3.492,-0.436,8.572],
      [2.959,-3.731,7.93],
      [2.692,-0.96,10.069],
      [-2.796,1.231,10.124],
      [-1.859,3.476,8.013],
      [2.478,1.258,8.359],
    ],
    faces: [
      [5,4,3],
      [4,2,3],
      [1,5,0],
      [4,5,1],
      [7,1,0],
      [1,7,6],
      [5,8,7],
      [7,0,5],
      [6,4,1],
      [4,6,9],
      [10,2,4],
      [4,9,10],
      [3,11,5],
      [8,5,11],
      [2,10,3],
      [11,3,10],
      [6,7,8],
      [8,9,6],
      [9,8,11],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.959,-3.731],[2.479,1.259]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.58,0.545],[5.66,7.93,0.545]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.57,
    sill: true,
    ledge: 5.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-antoniesbreestraat-8-amsterdam",
  name: "Sint Antoniesbreestraat 8 (Amsterdam)",
  description: "Sint Antoniesbreestraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03629/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005009?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
