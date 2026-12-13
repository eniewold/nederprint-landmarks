// Utrechtsestraat 116 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178600",
  origin: [121741.33,486085.5],
  groundHeight: 44.359,
  groundSamplePoints: [[8.643,1.843],[8.398,2.866],[8.887,0.82],[9.664,2.087]],
  groundNapM: 1.369,
  parts: [
  {
    vertices: [
      [-9.162,-0.19,-0.55],
      [6.842,3.576,-0.55],
      [7.818,-0.514,-0.55],
      [-2.852,-2.958,-0.55],
      [-3.218,-1.639,-0.55],
      [-8.481,-2.797,-0.55],
      [-2.589,-2.897,-0.55],
      [-3.863,1.057,-0.55],
      [7.39,1.282,-0.55],
      [-3.863,1.057,5.046],
      [-9.162,-0.19,4.894],
      [6.842,3.576,9.379],
      [-3.863,1.057,9.126],
      [-8.481,-2.797,4.937],
      [-3.218,-1.639,5.089],
      [-2.852,-2.958,5.112],
      [-2.589,-2.897,5.119],
      [7.39,1.282,14.268],
      [7.818,-0.514,10.992],
      [-2.589,-2.897,11.092],
      [-3.119,-1.253,5.089],
      [-3.119,-1.253,14.145],
    ],
    faces: [
      [6,3,4],
      [7,5,0],
      [8,7,1],
      [6,8,2],
      [8,6,4],
      [5,7,4],
      [7,8,4],
      [0,10,7],
      [9,7,10],
      [9,12,11],
      [1,7,9],
      [9,11,1],
      [13,5,4],
      [4,14,13],
      [14,4,3],
      [3,15,14],
      [15,3,6],
      [6,16,15],
      [10,0,5],
      [5,13,10],
      [1,11,8],
      [17,8,11],
      [8,17,18],
      [18,2,8],
      [16,6,2],
      [16,18,19],
      [18,16,2],
      [12,9,20],
      [20,21,12],
      [19,20,16],
      [20,19,21],
      [17,11,21],
      [12,21,11],
      [14,15,16],
      [10,13,9],
      [20,9,14],
      [14,16,20],
      [14,9,13],
      [17,19,18],
      [19,17,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.818,-0.516],[6.841,3.575]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.1,0.72],[5.18,7.43,0.58],[8.33,10.59,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.23,
    sill: true,
    ledge: 4.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-116-amsterdam",
  name: "Utrechtsestraat 116 (Amsterdam)",
  description: "Utrechtsestraat 116 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01411/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
