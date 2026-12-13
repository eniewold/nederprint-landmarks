// Korte Keizersstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182687",
  origin: [121993.72,487155.16],
  groundHeight: 44.856,
  groundSamplePoints: [[4.592,4.099],[3.673,4.926],[5.512,3.271],[5.295,4.879]],
  groundNapM: 1.866,
  parts: [
  {
    vertices: [
      [1.85,4.749,-0.55],
      [5.528,1.44,-0.55],
      [-2.308,-5.021,-0.55],
      [-5.2,-1.06,-0.55],
      [-2.785,-4.369,-0.55],
      [-2.93,0.811,-0.55],
      [5.528,1.44,13.933],
      [1.85,4.749,13.827],
      [-2.93,0.811,8.565],
      [-2.93,0.811,13.786],
      [-5.2,-1.06,8.221],
      [-2.308,-5.021,13.867],
      [-2.785,-4.369,8.532],
      [-1.183,-3.195,13.866],
      [-1.183,-3.195,8.773],
      [-2.785,-4.369,13.851],
    ],
    faces: [
      [4,1,2],
      [5,4,3],
      [1,5,0],
      [5,1,4],
      [0,7,1],
      [6,1,7],
      [8,9,7],
      [0,5,8],
      [8,7,0],
      [3,10,5],
      [8,5,10],
      [11,2,1],
      [1,6,11],
      [10,3,4],
      [4,12,10],
      [12,15,14],
      [13,14,15],
      [9,8,14],
      [14,13,9],
      [12,4,2],
      [12,11,15],
      [11,12,2],
      [10,12,14],
      [14,8,10],
      [7,9,6],
      [15,11,13],
      [13,6,9],
      [6,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.529,1.44],[1.85,4.75]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.538],[4.46,6.69,0.538],[7.7,9.93,0.538],[10.94,13.17,0.538]],
    depth: 0.41,
    arch: 0,
    crown: 13.81,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersstraat-6-amsterdam",
  name: "Korte Keizersstraat 6 (Amsterdam)",
  description: "Korte Keizersstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00946/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004074?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
