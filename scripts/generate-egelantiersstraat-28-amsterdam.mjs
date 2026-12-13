// Egelantiersstraat 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169258",
  origin: [120749.48,487819.33],
  groundHeight: 43.334,
  groundSamplePoints: [[-3.781,-1.499],[-3.424,-2.407],[-4.138,-0.592],[-4.758,-1.884]],
  groundNapM: 0.344,
  parts: [
  {
    vertices: [
      [1.927,2.847,-0.55],
      [2.452,1.513,-0.55],
      [2.268,1.451,-0.55],
      [3.175,-0.851,-0.55],
      [-1.809,-2.812,-0.55],
      [-3.237,0.818,-0.55],
      [0.614,-1.86,-0.55],
      [-0.819,1.768,-0.55],
      [2.452,1.513,6.218],
      [1.927,2.847,6.204],
      [2.268,1.451,6.49],
      [-0.819,1.768,10.361],
      [-3.237,0.818,6.631],
      [3.175,-0.851,6.512],
      [-1.809,-2.812,6.649],
      [0.614,-1.86,10.388],
    ],
    faces: [
      [0,1,2],
      [2,3,6],
      [7,4,5],
      [7,0,2],
      [4,7,6],
      [6,7,2],
      [0,9,1],
      [8,1,9],
      [8,2,1],
      [2,8,10],
      [5,12,7],
      [11,7,12],
      [7,11,9],
      [9,0,7],
      [2,10,3],
      [13,3,10],
      [12,5,4],
      [4,14,12],
      [13,6,3],
      [6,13,15],
      [14,4,6],
      [6,15,14],
      [8,9,10],
      [15,13,11],
      [11,10,9],
      [10,11,13],
      [12,15,11],
      [15,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.239,0.81],[-1.811,-2.82]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.95,0.72],[5.03,6.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.35,
    sill: true,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-28-amsterdam",
  name: "Egelantiersstraat 28 (Amsterdam)",
  description: "Egelantiersstraat 28 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
