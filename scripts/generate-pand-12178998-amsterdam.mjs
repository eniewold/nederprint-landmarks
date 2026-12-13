// Pand 12178998 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178998",
  origin: [121717.66,487272.83],
  groundHeight: 43.453,
  groundSamplePoints: [[-3.775,0.76],[-4.863,-1.186],[-2.687,2.706],[-4.692,1.272]],
  groundNapM: 0.463,
  parts: [
  {
    vertices: [
      [-0.421,3.993,-0.55],
      [5.732,0.556,-0.55],
      [4.686,-1.231,-0.55],
      [0.374,0.881,-0.55],
      [-2.861,-4.871,-0.55],
      [-4.771,-3.791,-0.55],
      [4.256,-1.02,-0.55],
      [5.544,0.66,-0.55],
      [5.544,0.66,2.33],
      [-0.421,3.993,2.274],
      [5.732,0.556,8.908],
      [5.544,0.66,8.872],
      [-4.771,-3.791,2.384],
      [-2.861,-4.871,2.402],
      [0.374,0.881,2.321],
      [4.256,-1.02,2.354],
      [4.256,-1.02,8.787],
      [4.686,-1.231,8.866],
    ],
    faces: [
      [3,4,5],
      [7,1,2],
      [3,5,0],
      [6,7,2],
      [7,3,0],
      [3,7,6],
      [0,9,7],
      [8,7,9],
      [8,11,10],
      [1,7,8],
      [8,10,1],
      [12,5,4],
      [4,13,12],
      [3,14,4],
      [13,4,14],
      [16,8,15],
      [8,16,11],
      [15,6,2],
      [15,17,16],
      [17,15,2],
      [9,0,5],
      [5,12,9],
      [1,10,17],
      [17,2,1],
      [14,3,6],
      [6,15,14],
      [11,16,17],
      [17,10,11],
      [12,13,14],
      [15,8,14],
      [9,12,14],
      [9,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.685,-1.23],[5.731,0.556]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.72,0.72],[3.91,5.53,0.65],[6.54,8.16,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178998-amsterdam",
  name: "Pand 12178998 (Amsterdam)",
  description: "Pand 12178998 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
