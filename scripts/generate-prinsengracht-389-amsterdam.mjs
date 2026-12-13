// Prinsengracht 389 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174962",
  origin: [120702.35,487186.92],
  groundHeight: 43.358,
  groundSamplePoints: [[5.788,-0.372],[5.714,-1.369],[5.862,0.626],[6.835,-0.449]],
  groundNapM: 0.368,
  parts: [
  {
    vertices: [
      [-4.556,-1.407,-0.55],
      [-4.443,-0.493,-0.55],
      [-4.486,-0.46,-0.55],
      [-4.283,2.285,-0.55],
      [4.59,1.737,-0.55],
      [4.296,-2.253,-0.55],
      [-4.577,-1.704,-0.55],
      [-4.423,0.384,-0.55],
      [4.446,-0.219,-0.55],
      [-4.283,2.285,8.731],
      [-4.423,0.384,11.603],
      [4.59,1.737,8.684],
      [4.446,-0.219,11.64],
      [-4.556,-1.407,8.805],
      [-4.577,-1.704,8.341],
      [4.296,-2.253,8.464],
      [-4.486,-0.46,10.284],
      [-4.443,-0.493,10.238],
    ],
    faces: [
      [1,2,7],
      [8,3,4],
      [1,5,0],
      [5,6,0],
      [3,8,7],
      [5,1,8],
      [7,8,1],
      [9,3,7],
      [7,10,9],
      [3,9,11],
      [11,4,3],
      [4,11,8],
      [12,8,11],
      [14,0,6],
      [0,14,13],
      [14,6,5],
      [5,15,14],
      [16,7,2],
      [7,16,10],
      [8,12,15],
      [15,5,8],
      [17,2,1],
      [2,17,16],
      [13,1,0],
      [1,13,17],
      [9,10,12],
      [12,11,9],
      [15,13,14],
      [17,15,12],
      [17,10,16],
      [15,17,13],
      [10,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.294,-2.267],[4.589,1.723]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.36,0.72],[4.44,6.17,0.58],[7.07,8.8,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.44,
    sill: true,
    ledge: 3.88,
    top: {"center":2.0,"width":2.92,"peak":11.83,"eave":9.29,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-389-amsterdam",
  name: "Prinsengracht 389 (Amsterdam)",
  description: "Prinsengracht 389 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
