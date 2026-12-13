// Korte Marnixstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168730",
  origin: [120648.78,488607.13],
  groundHeight: 44.68,
  groundSamplePoints: [[6.699,-2.763],[6.224,-3.914],[7.173,-1.612],[7.669,-3.163]],
  groundNapM: 1.69,
  parts: [
  {
    vertices: [
      [6.302,-0.18,-0.55],
      [5.465,-2.211,-0.55],
      [4.422,-3.102,-0.55],
      [3.759,-4.24,-0.55],
      [-6.408,-0.051,-0.55],
      [-4.516,4.546,-0.55],
      [6.288,0.102,-0.55],
      [6.17,-0.1,-0.55],
      [-6.408,-0.051,15.999],
      [3.759,-4.24,16.512],
      [4.422,-3.102,16.527],
      [-4.516,4.546,16.025],
      [5.465,-2.211,16.563],
      [6.17,-0.1,16.567],
      [6.288,0.102,16.57],
      [6.302,-0.18,16.574],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [2,5,7],
      [5,2,4],
      [8,4,3],
      [3,9,8],
      [2,10,9],
      [9,3,2],
      [8,5,4],
      [5,8,11],
      [10,2,1],
      [1,12,10],
      [6,14,13],
      [13,7,6],
      [7,13,0],
      [15,0,13],
      [5,11,6],
      [14,6,11],
      [0,15,12],
      [12,1,0],
      [8,9,10],
      [14,11,13],
      [12,15,13],
      [8,10,11],
      [13,11,10],
      [12,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.516,4.543],[-6.408,-0.054]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.49,0.54],[4.57,6.59,0.54],[7.49,9.51,0.54],[10.41,12.43,0.54],[13.33,15.35,0.54]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.99,
    sill: true,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixstraat-14-amsterdam",
  name: "Korte Marnixstraat 14 (Amsterdam)",
  description: "Korte Marnixstraat 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004082?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
