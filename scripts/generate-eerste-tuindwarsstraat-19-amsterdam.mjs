// Eerste Tuindwarsstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174313",
  origin: [120728.43,487855.87],
  groundHeight: 43.6,
  groundSamplePoints: [[-4.979,-1.68],[-4.564,-2.902],[-5.394,-0.457],[-5.973,-2.017]],
  groundNapM: 0.61,
  parts: [
  {
    vertices: [
      [-4.529,1.205,-0.55],
      [2.931,3.699,-0.55],
      [4.491,-1.202,-0.55],
      [-2.87,-3.683,-0.55],
      [-3.797,-0.953,-0.55],
      [3.596,1.611,-0.55],
      [-4.529,1.205,8.758],
      [-3.797,-0.953,12.57],
      [2.931,3.699,8.872],
      [3.596,1.611,12.537],
      [-2.87,-3.683,8.039],
      [4.491,-1.202,7.902],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,8],
      [9,8,7],
      [10,9,7],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.53,1.199],[-2.871,-3.691]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.42,0.561],[4.5,6.28,0.561],[7.18,8.95,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.59,
    sill: true,
    ledge: 3.94,
    top: {"center":2.58,"width":4.08,"peak":14.44,"eave":9.44,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-tuindwarsstraat-19-amsterdam",
  name: "Eerste Tuindwarsstraat 19 (Amsterdam)",
  description: "Eerste Tuindwarsstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00653/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002561?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
