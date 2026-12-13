// Koestraat 44 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171706",
  origin: [121750.72,487213.17],
  groundHeight: 43.743,
  groundSamplePoints: [[-2.876,1.641],[-2.176,2.856],[-3.576,0.426],[-3.786,2.165]],
  groundNapM: 0.753,
  parts: [
  {
    vertices: [
      [-0.306,3.397,-0.55],
      [3.123,1.509,-0.55],
      [0.27,-3.443,-0.55],
      [-3.105,-1.463,-0.55],
      [1.169,2.585,-0.55],
      [2.621,1.785,-0.55],
      [-0.492,-2.996,-0.55],
      [-1.927,-2.154,-0.55],
      [-0.492,-2.996,13.516],
      [0.27,-3.443,11.15],
      [-0.306,3.397,10.06],
      [-3.105,-1.463,10.788],
      [-1.927,-2.154,13.488],
      [3.123,1.509,11.874],
      [2.621,1.785,13.407],
      [1.169,2.585,13.38],
    ],
    faces: [
      [7,0,4],
      [5,1,2],
      [4,6,7],
      [0,7,3],
      [6,5,2],
      [5,6,4],
      [9,6,2],
      [6,9,8],
      [10,0,3],
      [3,11,10],
      [11,3,7],
      [7,12,11],
      [1,13,9],
      [9,2,1],
      [5,14,13],
      [13,1,5],
      [12,7,6],
      [6,8,12],
      [4,15,5],
      [14,5,15],
      [0,10,4],
      [15,4,10],
      [8,9,13],
      [13,14,8],
      [8,14,15],
      [15,12,8],
      [15,10,11],
      [11,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.123,1.509],[-0.306,3.397]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.3,0.72],[5.38,7.84,0.58],[8.74,11.2,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.84,
    sill: true,
    ledge: 4.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "koestraat-44-amsterdam",
  name: "Koestraat 44 (Amsterdam)",
  description: "Koestraat 44 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004023?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
