// Haringpakkerssteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178327",
  origin: [121641.41,487779.58],
  groundHeight: 44.373,
  groundSamplePoints: [[-2.552,-2.296],[-1.79,-3.171],[-3.314,-1.421],[-3.344,-2.986]],
  groundNapM: 1.383,
  parts: [
  {
    vertices: [
      [-3.056,0.342,-0.55],
      [-0.092,3.094,-0.55],
      [3.12,-0.186,-0.55],
      [-0.01,-3.158,-0.55],
      [3.029,-0.093,-0.55],
      [-1.167,-1.828,-0.55],
      [-1.819,1.491,-0.55],
      [-1.819,1.491,11.907],
      [-1.819,1.491,11.75],
      [-3.056,0.342,9.566],
      [-0.092,3.094,11.908],
      [-0.651,-1.615,10.607],
      [-0.651,-1.615,11.633],
      [-1.665,1.08,11.735],
      [3.029,-0.093,11.868],
      [3.029,-0.093,10.14],
      [-0.01,-3.158,9.945],
      [3.12,-0.186,10.087],
      [-1.167,-1.828,9.854],
      [-1.167,-1.828,10.672],
    ],
    faces: [
      [4,2,3],
      [5,0,6],
      [6,1,4],
      [4,3,5],
      [5,6,4],
      [0,9,6],
      [8,6,9],
      [7,8,9],
      [6,8,1],
      [10,1,8],
      [11,12,13],
      [7,13,8],
      [1,10,15],
      [15,4,1],
      [14,15,10],
      [16,3,2],
      [2,17,16],
      [9,0,5],
      [5,18,9],
      [19,11,18],
      [14,11,15],
      [11,14,12],
      [18,5,3],
      [18,16,19],
      [16,18,3],
      [4,15,17],
      [17,2,4],
      [9,11,13],
      [13,7,9],
      [11,9,18],
      [8,13,10],
      [14,10,13],
      [12,14,13],
      [19,16,11],
      [17,15,16],
      [11,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.057,0.34],[-0.01,-3.16]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.73,0.72],[4.81,6.79,0.58],[7.69,9.67,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.31,
    sill: true,
    ledge: 4.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "haringpakkerssteeg-4-amsterdam",
  name: "Haringpakkerssteeg 4 (Amsterdam)",
  description: "Haringpakkerssteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003338?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
