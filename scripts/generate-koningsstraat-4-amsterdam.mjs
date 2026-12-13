// Koningsstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182297",
  origin: [121906.03,487306.63],
  groundHeight: 44.618,
  groundSamplePoints: [[2.984,3.286],[3.837,2.51],[2.131,4.062],[3.69,4.063]],
  groundNapM: 1.628,
  parts: [
  {
    vertices: [
      [-0.368,-3.832,-0.55],
      [-3.782,-0.733,-0.55],
      [0.369,3.839,-0.55],
      [3.78,0.736,-0.55],
      [-1.646,1.62,-0.55],
      [1.862,-1.378,-0.55],
      [-0.082,0.168,12.957],
      [-0.082,0.168,11.36],
      [1.862,-1.378,11.381],
      [1.862,-1.378,12.73],
      [-0.368,-3.832,11.291],
      [0.369,3.839,7.586],
      [-1.646,1.62,11.347],
      [-1.646,1.62,12.865],
      [-0.424,0.596,11.359],
      [-0.424,0.596,12.791],
      [-3.782,-0.733,11.26],
      [3.78,0.736,7.704],
    ],
    faces: [
      [5,2,3],
      [4,5,0],
      [0,1,4],
      [2,5,4],
      [9,7,8],
      [7,9,6],
      [5,8,10],
      [10,0,5],
      [11,2,4],
      [12,13,11],
      [11,4,12],
      [15,12,14],
      [12,15,13],
      [16,1,0],
      [0,10,16],
      [16,4,1],
      [4,16,12],
      [2,11,3],
      [17,3,11],
      [3,17,5],
      [8,5,17],
      [9,8,17],
      [15,14,7],
      [7,6,15],
      [11,13,15],
      [9,17,11],
      [15,6,9],
      [9,11,15],
      [10,8,7],
      [12,16,14],
      [7,14,16],
      [10,7,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.781,0.736],[0.37,3.839]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.25,0.72],[4.21,5.67,0.58],[6.68,8.14,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.5,
    sill: true,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "koningsstraat-4-amsterdam",
  name: "Koningsstraat 4 (Amsterdam)",
  description: "Koningsstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01096/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004036?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
