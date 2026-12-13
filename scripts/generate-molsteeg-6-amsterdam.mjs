// Molsteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175581",
  origin: [121191.76,487494.37],
  groundHeight: 44.253,
  groundSamplePoints: [[-2.716,-4.793],[-3.45,-4.33],[-1.981,-5.255],[-3.275,-5.681]],
  groundNapM: 1.263,
  parts: [
  {
    vertices: [
      [0.448,4.48,-0.55],
      [3.462,2.704,-0.55],
      [-0.526,-4.59,-0.55],
      [-0.559,-4.535,-0.55],
      [-3.299,-2.753,-0.55],
      [-3.463,-2.738,-0.55],
      [-2.203,-3.466,-0.55],
      [1.579,3.813,-0.55],
      [-3.299,-2.753,7.957],
      [-2.203,-3.466,10.242],
      [0.448,4.48,7.971],
      [-3.463,-2.738,7.689],
      [1.579,3.813,10.272],
      [3.462,2.704,6.919],
      [-0.559,-4.535,7.244],
      [-0.526,-4.59,7.158],
    ],
    faces: [
      [1,2,3],
      [7,6,4],
      [4,5,0],
      [6,7,1],
      [6,1,3],
      [7,4,0],
      [8,4,6],
      [6,9,8],
      [11,0,5],
      [0,11,10],
      [11,5,4],
      [4,8,11],
      [0,10,7],
      [12,7,10],
      [7,12,13],
      [13,1,7],
      [14,6,3],
      [6,14,9],
      [15,3,2],
      [3,15,14],
      [1,13,2],
      [15,2,13],
      [8,10,11],
      [8,9,12],
      [10,8,12],
      [12,9,13],
      [15,13,14],
      [14,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.465,-2.725],[-0.527,-4.576]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.47,0.72],[5.55,7.72,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.36,
    sill: true,
    ledge: 4.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "molsteeg-6-amsterdam",
  name: "Molsteeg 6 (Amsterdam)",
  description: "Molsteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
