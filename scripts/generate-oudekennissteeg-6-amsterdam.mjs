// Oudekennissteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171949",
  origin: [121750.25,487431.06],
  groundHeight: 44.39,
  groundSamplePoints: [[1.893,4.189],[2.863,3.762],[0.923,4.617],[2.317,5.15]],
  groundNapM: 1.4,
  parts: [
  {
    vertices: [
      [-0.59,3.813,-0.55],
      [3.29,2.103,-0.55],
      [0.702,-3.817,-0.55],
      [-3.37,-1.969,-0.55],
      [-2.899,-2.182,-0.55],
      [-1.172,2.604,-0.55],
      [2.815,1.017,-0.55],
      [-0.59,3.813,6.169],
      [-1.172,2.604,7.841],
      [-0.805,2.459,10.796],
      [-0.805,2.459,7.819],
      [-1.172,2.604,10.832],
      [-3.37,-1.969,10.718],
      [3.29,2.103,6.132],
      [-2.899,-2.182,6.105],
      [-2.899,-2.182,10.67],
      [0.702,-3.817,6.146],
      [-0.805,2.459,6.097],
      [2.815,1.017,6.137],
      [2.815,1.017,7.609],
    ],
    faces: [
      [6,0,1],
      [6,2,4],
      [4,3,5],
      [0,6,5],
      [6,4,5],
      [7,0,5],
      [5,8,7],
      [8,11,9],
      [9,10,8],
      [8,5,3],
      [8,12,11],
      [12,8,3],
      [0,7,13],
      [13,1,0],
      [14,3,4],
      [14,15,12],
      [3,14,12],
      [14,4,2],
      [2,16,14],
      [10,9,15],
      [14,17,10],
      [10,15,14],
      [19,17,18],
      [17,19,10],
      [1,13,6],
      [18,6,13],
      [19,18,13],
      [6,18,2],
      [16,2,18],
      [11,12,15],
      [15,9,11],
      [7,8,10],
      [19,13,7],
      [7,10,19],
      [17,14,16],
      [16,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.289,2.099],[-0.591,3.809]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.11,0.72],[4.3,6.13,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 6.77,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekennissteeg-6-amsterdam",
  name: "Oudekennissteeg 6 (Amsterdam)",
  description: "Oudekennissteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004770?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
