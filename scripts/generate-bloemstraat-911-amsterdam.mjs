// Bloemstraat 9–11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174031",
  origin: [120623.24,487500.76],
  groundHeight: 43.481,
  groundSamplePoints: [[-2.309,6.246],[-3.689,5.719],[-0.929,6.773],[-2.683,7.227]],
  groundNapM: 0.491,
  parts: [
  {
    vertices: [
      [0.935,6.046,-0.55],
      [4.599,-3.969,-0.55],
      [-0.95,-5.997,-0.55],
      [-4.586,3.939,-0.55],
      [0.867,6.009,-0.55],
      [1.949,-4.938,-0.55],
      [-1.667,5.047,-0.55],
      [-1.667,5.047,15.032],
      [-4.586,3.939,9.951],
      [0.867,6.009,10.519],
      [-0.95,-5.997,10.023],
      [1.949,-4.938,15.047],
      [4.599,-3.969,10.351],
      [0.935,6.046,10.393],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [6,5,3],
      [6,4,1],
      [5,6,1],
      [3,8,6],
      [7,6,8],
      [6,7,9],
      [9,4,6],
      [8,3,2],
      [2,10,8],
      [10,2,5],
      [5,11,10],
      [0,13,12],
      [12,1,0],
      [4,9,13],
      [13,0,4],
      [12,5,1],
      [5,12,11],
      [8,11,7],
      [11,8,10],
      [9,7,12],
      [12,13,9],
      [11,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.933,6.039],[-4.587,3.931]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.62,0.626],[3.81,5.39,0.626],[6.4,7.98,0.626],[8.99,10.57,0.626]],
    depth: 0.41,
    arch: 0,
    crown: 11.21,
    sill: false,
    ledge: 3.14,
    top: {"center":2.95,"width":4.83,"peak":16.43,"eave":11.06,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-911-amsterdam",
  name: "Bloemstraat 9–11 (Amsterdam)",
  description: "Bloemstraat 9–11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01172/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
