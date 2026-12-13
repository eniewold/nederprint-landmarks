// Egelantiersstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172995",
  origin: [120773.69,487827.49],
  groundHeight: 43.312,
  groundSamplePoints: [[3.934,-8.908],[8.292,-7.401],[-0.423,-10.414],[4.277,-9.9]],
  groundNapM: 0.322,
  parts: [
  {
    vertices: [
      [-5.744,-9.21,-0.55],
      [-9.149,0.065,-0.55],
      [5.152,4.432,-0.55],
      [5.476,3.492,-0.55],
      [9.011,4.704,-0.55],
      [12.209,-4.611,-0.55],
      [-4.438,-10.367,-0.55],
      [-5.484,-9.116,-0.55],
      [12.209,-4.611,13.571],
      [9.011,4.704,13.723],
      [5.476,3.492,13.664],
      [-9.149,0.065,13.451],
      [-5.744,-9.21,13.302],
      [-5.484,-9.116,13.307],
      [5.152,4.432,13.679],
      [-4.438,-10.367,13.292],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [3,6,7],
      [1,7,0],
      [6,3,5],
      [1,3,7],
      [4,9,8],
      [8,5,4],
      [3,10,4],
      [9,4,10],
      [12,1,0],
      [1,12,11],
      [12,0,7],
      [7,13,12],
      [2,14,10],
      [10,3,2],
      [1,11,2],
      [14,2,11],
      [15,7,6],
      [7,15,13],
      [15,6,5],
      [5,8,15],
      [11,12,13],
      [10,14,11],
      [8,9,10],
      [13,15,10],
      [10,11,13],
      [8,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.011,4.704],[5.476,3.492]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.23,0.72],[4.42,6.6,0.65],[7.61,9.8,0.65],[10.81,12.99,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.63,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-14-amsterdam",
  name: "Egelantiersstraat 14 (Amsterdam)",
  description: "Egelantiersstraat 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
