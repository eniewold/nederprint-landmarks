// Verversstraat 139 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178448",
  origin: [121720.42,486842.94],
  groundHeight: 44.227,
  groundSamplePoints: [[-3.443,2.229],[-2.558,3.592],[-4.328,0.866],[-4.324,2.801]],
  groundNapM: 1.237,
  parts: [
  {
    vertices: [
      [-0.539,4.207,-0.55],
      [4.075,1.214,-0.55],
      [0.535,-4.238,-0.55],
      [-4.079,-1.244,-0.55],
      [4.075,1.214,3.439],
      [-0.539,4.207,3.493],
      [0.535,-4.238,3.451],
      [-4.079,-1.244,3.505],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.541,4.22],[-4.08,-1.232]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.665]],
    depth: 0.41,
    arch: 0,
    crown: 3.45,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.534,-4.226],[4.074,1.227]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.77,0.666]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-139-amsterdam",
  name: "Verversstraat 139 (Amsterdam)",
  description: "Verversstraat 139 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
