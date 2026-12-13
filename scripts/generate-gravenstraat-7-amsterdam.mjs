// Gravenstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175430",
  origin: [121323.59,487488.49],
  groundHeight: 44.752,
  groundSamplePoints: [[-0.16,3.712],[0.933,3.803],[-1.254,3.621],[-0.247,4.759]],
  groundNapM: 1.762,
  parts: [
  {
    vertices: [
      [2.191,-2.358,-0.55],
      [-2.189,-2.393,-0.55],
      [-2.234,2.171,-0.55],
      [-2.15,2.195,-0.55],
      [-1.93,2.212,-0.55],
      [-1.926,2.155,-0.55],
      [-0.975,2.229,-0.55],
      [-0.98,2.288,-0.55],
      [2.141,2.535,-0.55],
      [-2.189,-2.393,8.831],
      [2.191,-2.358,8.755],
      [-0.98,2.288,8.607],
      [-0.975,2.229,8.609],
      [2.141,2.535,8.543],
      [-1.926,2.155,8.629],
      [-1.93,2.212,8.626],
      [-2.15,2.195,8.631],
      [-2.234,2.171,8.633],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [6,7,8],
      [3,5,2],
      [6,8,0],
      [6,1,5],
      [1,6,0],
      [10,1,0],
      [1,10,9],
      [11,7,6],
      [6,12,11],
      [7,11,13],
      [13,8,7],
      [8,13,0],
      [10,0,13],
      [5,14,12],
      [12,6,5],
      [4,15,5],
      [14,5,15],
      [3,16,15],
      [15,4,3],
      [2,17,16],
      [16,3,2],
      [17,2,1],
      [1,9,17],
      [15,16,14],
      [13,11,12],
      [9,10,12],
      [17,14,16],
      [13,12,10],
      [9,14,17],
      [9,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.139,2.549],[-2.236,2.185]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.57,0.72],[5.65,7.9,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.54,
    sill: true,
    ledge: 5.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "gravenstraat-7-amsterdam",
  name: "Gravenstraat 7 (Amsterdam)",
  description: "Gravenstraat 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003742?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
