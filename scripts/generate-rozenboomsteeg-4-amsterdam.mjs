// Rozenboomsteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175493",
  origin: [121192.65,486936.35],
  groundHeight: 44.544,
  groundSamplePoints: [[1.735,-4.543],[0.926,-4.844],[2.544,-4.242],[2.101,-5.527]],
  groundNapM: 1.554,
  parts: [
  {
    vertices: [
      [2.879,-2.686,-0.55],
      [-0.355,-3.889,-0.55],
      [-2.886,2.885,-0.55],
      [0.401,3.728,-0.55],
      [0.894,2.451,-0.55],
      [1.807,0.089,-0.55],
      [-1.388,-1.124,-0.55],
      [-2.295,1.303,-0.55],
      [0.894,2.451,11.783],
      [0.401,3.728,11.718],
      [-2.295,1.303,11.798],
      [-1.388,-1.124,14.745],
      [-2.886,2.885,11.717],
      [-0.355,-3.889,9.857],
      [2.879,-2.686,9.734],
      [1.807,0.089,14.663],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [3,7,2],
      [7,3,4],
      [5,6,4],
      [7,4,6],
      [3,9,4],
      [8,4,9],
      [10,7,6],
      [6,11,10],
      [12,2,7],
      [7,10,12],
      [13,6,1],
      [6,13,11],
      [2,12,3],
      [9,3,12],
      [14,1,0],
      [1,14,13],
      [4,8,5],
      [15,5,8],
      [5,15,14],
      [14,0,5],
      [10,8,9],
      [9,12,10],
      [10,11,8],
      [15,8,11],
      [13,15,11],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.353,-3.879],[2.882,-2.676]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.85,0.72],[4.93,7.0,0.58],[7.9,9.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.61,
    sill: true,
    ledge: 4.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenboomsteeg-4-amsterdam",
  name: "Rozenboomsteeg 4 (Amsterdam)",
  description: "Rozenboomsteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004423?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
