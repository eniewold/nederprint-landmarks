// Molenpad 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168823",
  origin: [120653.79,486672.92],
  groundHeight: 43.495,
  groundSamplePoints: [[2.109,-3.905],[0.483,-4.783],[3.735,-3.027],[2.608,-4.829]],
  groundNapM: 0.505,
  parts: [
  {
    vertices: [
      [-4.711,0.945,-0.55],
      [1.798,4.45,-0.55],
      [4.72,-0.977,-0.55],
      [-1.784,-4.49,-0.55],
      [-2.224,-3.673,-0.55],
      [4.228,-0.064,-0.55],
      [-4.711,0.945,14.411],
      [-2.224,-3.673,14.005],
      [-1.784,-4.49,12.707],
      [1.798,4.45,14.538],
      [4.228,-0.064,14.141],
      [4.72,-0.977,12.691],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [0,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,10],
      [10,5,1],
      [11,3,2],
      [3,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [8,10,7],
      [10,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.784,-4.474],[4.719,-0.961]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.55,3.67,0.567],[4.46,6.54,0.567],[7.44,9.52,0.567],[10.42,12.49,0.567]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.41,
    sill: true,
    ledge: 4.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "molenpad-20-amsterdam",
  name: "Molenpad 20 (Amsterdam)",
  description: "Molenpad 20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02156/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003800?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
