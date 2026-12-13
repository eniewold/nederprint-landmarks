// Anjeliersstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176627",
  origin: [120855.06,487932.84],
  groundHeight: 43.604,
  groundSamplePoints: [[-1.696,5.257],[-0.766,5.542],[-2.626,4.973],[-2.003,6.261]],
  groundNapM: 0.614,
  parts: [
  {
    vertices: [
      [3.162,-3.352,-0.55],
      [-0.532,-4.568,-0.55],
      [-3.161,3.41,-0.55],
      [0.559,4.548,-0.55],
      [2.513,-1.385,-0.55],
      [-1.19,-2.572,-0.55],
      [-1.37,3.957,-0.55],
      [-0.42,-2.595,9.607],
      [-0.42,-2.595,6.369],
      [0.627,-2.163,6.405],
      [0.627,-2.163,11.251],
      [-1.19,-2.572,8.548],
      [-1.19,-2.572,6.357],
      [-3.161,3.41,8.418],
      [-1.37,3.957,11.145],
      [0.559,4.548,8.412],
      [-0.532,-4.568,6.282],
      [3.162,-3.352,6.398],
      [2.513,-1.385,6.471],
      [2.513,-1.385,8.491],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [6,3,4],
      [5,4,1],
      [5,6,4],
      [7,8,9],
      [9,10,7],
      [11,12,8],
      [8,7,11],
      [12,2,5],
      [12,11,13],
      [2,12,13],
      [2,13,6],
      [14,6,13],
      [6,14,15],
      [15,3,6],
      [16,5,1],
      [5,16,12],
      [16,1,0],
      [0,17,16],
      [19,9,18],
      [9,19,10],
      [4,18,17],
      [17,0,4],
      [3,15,18],
      [18,4,3],
      [19,18,15],
      [10,14,13],
      [13,11,7],
      [7,10,13],
      [12,16,8],
      [18,9,17],
      [8,16,9],
      [17,9,16],
      [14,10,19],
      [19,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.559,4.536],[-3.16,3.397]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.23,0.72],[4.31,5.95,0.58],[6.85,8.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.13,
    sill: true,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-3-amsterdam",
  name: "Anjeliersstraat 3 (Amsterdam)",
  description: "Anjeliersstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01339/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
