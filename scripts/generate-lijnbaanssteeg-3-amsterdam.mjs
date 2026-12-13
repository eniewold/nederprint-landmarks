// Lijnbaanssteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175182",
  origin: [121267.36,487692.83],
  groundHeight: 43.881,
  groundSamplePoints: [[2.771,5.049],[1.819,5.579],[3.724,4.52],[3.281,5.967]],
  groundNapM: 0.891,
  parts: [
  {
    vertices: [
      [-0.197,-4.934,-0.55],
      [-4.025,-2.845,-0.55],
      [0.211,4.913,-0.55],
      [4.021,2.795,-0.55],
      [0.584,-3.501,-0.55],
      [-3.147,-1.238,-0.55],
      [-3.147,-1.238,11.339],
      [-3.147,-1.238,10.273],
      [0.584,-3.501,8.711],
      [0.584,-3.501,11.393],
      [4.021,2.795,11.184],
      [-4.025,-2.845,10.273],
      [0.211,4.913,11.135],
      [-0.197,-4.934,8.711],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,5,1],
      [1,11,7],
      [7,2,5],
      [7,6,12],
      [2,7,12],
      [2,12,3],
      [10,3,12],
      [13,1,0],
      [1,13,11],
      [4,8,13],
      [13,0,4],
      [6,9,10],
      [10,12,6],
      [7,11,8],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.02,2.81],[0.21,4.929]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.06,0.72],[5.14,7.36,0.58],[8.26,10.48,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.12,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaanssteeg-3-amsterdam",
  name: "Lijnbaanssteeg 3 (Amsterdam)",
  description: "Lijnbaanssteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004180?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
