// Binnen Bantammerstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181778",
  origin: [121986.74,487418.87],
  groundHeight: 44.805,
  groundSamplePoints: [[2.609,3.22],[3.537,2.567],[1.68,3.874],[3.213,4.079]],
  groundNapM: 1.815,
  parts: [
  {
    vertices: [
      [-0.232,-3.599,-0.55],
      [-3.564,-0.555,-0.55],
      [-0.026,3.429,-0.55],
      [0.099,3.393,-0.55],
      [3.688,0.813,-0.55],
      [1.835,2.146,-0.55],
      [2.691,1.531,-0.55],
      [2.12,-0.952,-0.55],
      [-1.767,-2.197,-0.55],
      [2.12,-0.952,7.287],
      [2.12,-0.952,8.332],
      [1.862,-0.154,8.351],
      [0.099,3.393,7.27],
      [-0.026,3.429,7.086],
      [-3.564,-0.555,6.912],
      [-0.232,-3.599,7.54],
      [-1.767,-2.197,10.683],
      [2.691,1.531,8.977],
      [1.835,2.146,10.571],
      [3.688,0.813,9.288],
    ],
    faces: [
      [7,5,6],
      [6,4,7],
      [7,0,8],
      [8,1,2],
      [8,5,7],
      [3,8,2],
      [5,8,3],
      [9,10,11],
      [2,13,3],
      [12,3,13],
      [14,2,1],
      [2,14,13],
      [7,9,0],
      [15,0,9],
      [15,8,0],
      [8,15,16],
      [5,18,17],
      [17,6,5],
      [6,17,4],
      [19,4,17],
      [4,19,9],
      [9,7,4],
      [10,9,19],
      [14,1,8],
      [8,16,14],
      [3,12,5],
      [18,5,12],
      [11,17,18],
      [15,9,16],
      [18,16,11],
      [11,16,9],
      [10,19,11],
      [17,11,19],
      [14,18,12],
      [12,13,14],
      [18,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.689,0.809],[-0.026,3.424]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.59,0.72],[5.67,7.96,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.6,
    sill: true,
    ledge: 5.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-24-amsterdam",
  name: "Binnen Bantammerstraat 24 (Amsterdam)",
  description: "Binnen Bantammerstraat 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00627/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
