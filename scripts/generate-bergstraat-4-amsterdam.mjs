// Bergstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176092",
  origin: [121119.68,487624.78],
  groundHeight: 43.635,
  groundSamplePoints: [[-2.829,-2.842],[-2.395,-3.169],[-3.262,-2.514],[-3.462,-3.68]],
  groundNapM: 0.645,
  parts: [
  {
    vertices: [
      [0.296,3.492,-0.55],
      [3.052,1.596,-0.55],
      [-0.802,-3.984,-0.55],
      [-1.313,-3.623,-0.55],
      [-1.216,-3.524,-0.55],
      [-1.409,-2.78,-0.55],
      [-1.147,-2.435,-0.55],
      [-2.879,-1.123,-0.55],
      [1.395,-0.802,-0.55],
      [-1.341,1.113,-0.55],
      [3.052,1.596,12.038],
      [0.296,3.492,12.275],
      [-1.341,1.113,17.124],
      [1.395,-0.802,16.935],
      [-2.879,-1.123,13.753],
      [-1.147,-2.435,13.532],
      [-0.802,-3.984,12.135],
      [-1.313,-3.623,12.173],
      [-1.409,-2.78,12.994],
      [-1.216,-3.524,12.342],
    ],
    faces: [
      [9,1,8],
      [2,3,4],
      [4,5,6],
      [6,7,9],
      [1,9,0],
      [6,2,4],
      [6,9,8],
      [2,6,8],
      [0,11,10],
      [10,1,0],
      [11,0,9],
      [9,12,11],
      [1,10,8],
      [13,8,10],
      [14,9,7],
      [9,14,12],
      [15,7,6],
      [7,15,14],
      [8,13,16],
      [16,2,8],
      [16,3,2],
      [3,16,17],
      [18,6,5],
      [6,18,15],
      [19,5,4],
      [5,19,18],
      [17,4,3],
      [4,17,19],
      [11,12,13],
      [13,10,11],
      [19,17,16],
      [15,13,12],
      [12,14,15],
      [16,18,19],
      [13,15,16],
      [18,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.881,-1.11],[-1.148,-2.42]],
    margin: 0.38,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.92,0.72],[5.0,7.26,0.58],[8.16,10.43,0.58],[11.33,13.59,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bergstraat-4-amsterdam",
  name: "Bergstraat 4 (Amsterdam)",
  description: "Bergstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002518?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
