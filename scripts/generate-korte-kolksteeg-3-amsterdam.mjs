// Korte Kolksteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179355",
  origin: [121389.01,487760.1],
  groundHeight: 44.057,
  groundSamplePoints: [[1.389,3.896],[-0.051,4.391],[2.829,3.401],[1.73,4.889]],
  groundNapM: 1.067,
  parts: [
  {
    vertices: [
      [-1.929,3.594,-0.55],
      [3.83,1.615,-0.55],
      [2.423,-3.082,-0.55],
      [-1.629,-1.97,-0.55],
      [-1.996,-3.307,-0.55],
      [-3.696,-2.839,-0.55],
      [3.83,1.615,12.161],
      [-1.929,3.594,12.039],
      [-3.696,-2.839,11.905],
      [-1.996,-3.307,11.943],
      [-1.629,-1.97,11.971],
      [2.423,-3.082,12.06],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.83,1.629],[-1.93,3.609]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.36,0.639],[5.44,7.96,0.58],[8.86,11.38,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.02,
    sill: true,
    ledge: 4.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-kolksteeg-3-amsterdam",
  name: "Korte Kolksteeg 3 (Amsterdam)",
  description: "Korte Kolksteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004075?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
