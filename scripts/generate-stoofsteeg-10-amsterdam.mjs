// Stoofsteeg 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171244",
  origin: [121647.26,487288.93],
  groundHeight: 43.888,
  groundSamplePoints: [[1.739,2.854],[2.649,2.323],[0.829,3.384],[2.268,3.761]],
  groundNapM: 0.898,
  parts: [
  {
    vertices: [
      [2.878,0.626,-0.55],
      [0.857,-2.654,-0.55],
      [-2.891,-0.71,-0.55],
      [-0.761,2.749,-0.55],
      [0.389,2.038,-0.55],
      [-1.47,-1.448,-0.55],
      [-0.313,2.472,-0.55],
      [2.513,0.032,-0.55],
      [2.878,0.626,7.45],
      [0.389,2.038,7.385],
      [-0.761,2.749,10.138],
      [-2.891,-0.71,10.319],
      [-1.47,-1.448,8.612],
      [-1.47,-1.448,8.176],
      [-0.521,1.765,8.503],
      [-0.521,1.765,9.404],
      [0.857,-2.654,8.258],
      [2.513,0.032,8.597],
      [-0.313,2.472,9.578],
      [-0.313,2.472,7.316],
    ],
    faces: [
      [6,5,2],
      [2,3,6],
      [4,0,7],
      [5,7,1],
      [5,6,4],
      [5,4,7],
      [4,9,0],
      [8,0,9],
      [10,3,2],
      [2,11,10],
      [14,15,12],
      [12,13,14],
      [13,2,5],
      [13,12,11],
      [2,13,11],
      [7,17,16],
      [16,1,7],
      [0,8,7],
      [17,7,8],
      [13,5,1],
      [1,16,13],
      [3,10,19],
      [19,6,3],
      [18,19,10],
      [19,18,14],
      [15,14,18],
      [6,19,4],
      [9,4,19],
      [17,14,13],
      [13,16,17],
      [11,12,15],
      [18,10,15],
      [11,15,10],
      [17,8,9],
      [19,14,9],
      [17,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.878,0.626],[-0.761,2.749]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.4,0.72],[5.48,7.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.21,
    sill: true,
    ledge: 4.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "stoofsteeg-10-amsterdam",
  name: "Stoofsteeg 10 (Amsterdam)",
  description: "Stoofsteeg 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005053?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
