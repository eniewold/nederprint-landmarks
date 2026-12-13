// Verversstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178634",
  origin: [121708.31,486844.67],
  groundHeight: 44.251,
  groundSamplePoints: [[3.623,-2.266],[2.863,-3.407],[4.384,-1.126],[4.497,-2.849]],
  groundNapM: 1.261,
  parts: [
  {
    vertices: [
      [-0.856,3.833,-0.55],
      [4.023,0.751,-0.55],
      [0.981,-3.812,-0.55],
      [-4.081,-0.831,-0.55],
      [-2.39,1.614,-0.55],
      [2.604,-1.377,-0.55],
      [-0.856,3.833,8.969],
      [-2.39,1.614,11.551],
      [-4.081,-0.831,8.745],
      [4.023,0.751,9.021],
      [0.981,-3.812,8.707],
      [2.604,-1.377,11.472],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.979,-3.799],[4.021,0.764]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.37,0.592],[4.45,6.18,0.58],[7.08,8.82,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.46,
    sill: true,
    ledge: 3.89,
    top: {"center":2.74,"width":4.4,"peak":11.85,"eave":9.31,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-34-amsterdam",
  name: "Verversstraat 34 (Amsterdam)",
  description: "Verversstraat 34 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
