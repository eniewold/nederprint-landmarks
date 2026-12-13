// Verversstraat 131 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178985",
  origin: [121728.13,486854.03],
  groundHeight: 44.245,
  groundSamplePoints: [[-3.585,2.405],[-4.393,1.242],[-2.778,3.567],[-4.448,3.004]],
  groundNapM: 1.255,
  parts: [
  {
    vertices: [
      [-4.09,-0.703,-0.55],
      [-4.031,-0.487,-0.55],
      [-0.86,3.947,-0.55],
      [4.159,0.65,-0.55],
      [0.85,-3.976,-0.55],
      [-1.622,-2.338,-0.55],
      [1.669,2.286,-0.55],
      [0.85,-3.976,9.029],
      [4.159,0.65,9.017],
      [1.669,2.286,11.505],
      [-0.86,3.947,8.111],
      [-4.031,-0.487,8.097],
      [-4.09,-0.703,8.184],
      [-1.622,-2.338,11.506],
    ],
    faces: [
      [6,4,5],
      [5,0,1],
      [5,2,6],
      [4,6,3],
      [2,5,1],
      [3,8,4],
      [7,4,8],
      [6,9,8],
      [8,3,6],
      [11,2,1],
      [2,11,10],
      [2,10,6],
      [9,6,10],
      [11,1,0],
      [0,12,11],
      [12,0,5],
      [5,13,12],
      [7,5,4],
      [5,7,13],
      [11,12,13],
      [9,10,13],
      [11,13,10],
      [7,8,9],
      [9,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.862,3.959],[-4.091,-0.69]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.607],[3.87,5.44,0.607],[6.45,8.03,0.607]],
    depth: 0.41,
    arch: 0,
    crown: 8.67,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-131-amsterdam",
  name: "Verversstraat 131 (Amsterdam)",
  description: "Verversstraat 131 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
