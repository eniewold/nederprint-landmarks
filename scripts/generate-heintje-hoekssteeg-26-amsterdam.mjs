// Heintje Hoekssteeg 2–6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178813",
  origin: [121718.63,487613.61],
  groundHeight: 44.799,
  groundSamplePoints: [[1.821,3.622],[-1.929,5.776],[5.571,1.468],[2.344,4.533]],
  groundNapM: 1.809,
  parts: [
  {
    vertices: [
      [-9.214,3.627,-0.55],
      [-9.142,3.56,-0.55],
      [-6.713,6.219,-0.55],
      [-6.786,6.286,-0.55],
      [-6.351,6.763,-0.55],
      [8.648,-1.853,-0.55],
      [5.672,-7.165,-0.55],
      [-9.481,3.362,-0.55],
      [-9.421,3.402,-0.55],
      [5.672,-7.165,12.342],
      [8.648,-1.853,12.28],
      [-6.786,6.286,12.371],
      [-6.713,6.219,12.371],
      [-6.351,6.763,12.364],
      [-9.481,3.362,12.415],
      [-9.142,3.56,12.411],
      [-9.421,3.402,12.414],
      [-9.214,3.627,12.411],
    ],
    faces: [
      [2,3,4],
      [2,5,6],
      [1,7,8],
      [8,0,1],
      [5,2,4],
      [7,1,6],
      [1,2,6],
      [5,10,6],
      [9,6,10],
      [11,3,2],
      [2,12,11],
      [13,4,3],
      [3,11,13],
      [9,7,6],
      [7,9,14],
      [4,13,10],
      [10,5,4],
      [12,2,1],
      [1,15,12],
      [7,14,16],
      [16,8,7],
      [17,0,8],
      [8,16,17],
      [0,17,15],
      [15,1,0],
      [13,11,12],
      [9,10,12],
      [16,14,15],
      [15,17,16],
      [13,12,10],
      [9,15,14],
      [9,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.648,-1.857],[-6.351,6.76]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.88,0.656],[4.07,5.91,0.65],[6.92,8.77,0.65],[9.78,11.62,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.26,
    sill: false,
    ledge: 3.4,
  },
  {
    line: [[-6.351,6.76],[-9.481,3.359]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.9,0.72],[4.09,5.95,0.65],[6.96,8.82,0.65],[9.83,11.69,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "heintje-hoekssteeg-26-amsterdam",
  name: "Heintje Hoekssteeg 2–6 (Amsterdam)",
  description: "Heintje Hoekssteeg 2–6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003362?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
