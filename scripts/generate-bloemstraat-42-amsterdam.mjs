// Bloemstraat 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174036",
  origin: [120567.56,487499.16],
  groundHeight: 43.464,
  groundSamplePoints: [[-3.928,-1.421],[-3.194,-3.411],[-4.661,0.568],[-4.913,-1.785]],
  groundNapM: 0.474,
  parts: [
  {
    vertices: [
      [-1.328,-4.889,-0.55],
      [-4.063,2.992,-0.55],
      [1.206,4.992,-0.55],
      [4.17,-2.998,-0.55],
      [-1.191,-4.944,-0.55],
      [1.59,-3.941,-0.55],
      [-1.266,4.076,-0.55],
      [-1.328,-4.889,8.721],
      [-1.191,-4.944,8.895],
      [1.59,-3.941,13.594],
      [4.17,-2.998,8.918],
      [-4.063,2.992,8.917],
      [-1.266,4.076,13.685],
      [1.206,4.992,9.196],
    ],
    faces: [
      [5,4,0],
      [5,1,6],
      [6,2,3],
      [1,5,0],
      [5,6,3],
      [7,0,4],
      [4,8,7],
      [10,5,3],
      [5,10,9],
      [7,1,0],
      [1,7,11],
      [1,11,6],
      [12,6,11],
      [8,4,5],
      [5,9,8],
      [2,13,10],
      [10,3,2],
      [6,12,13],
      [13,2,6],
      [11,9,12],
      [8,11,7],
      [11,8,9],
      [9,10,12],
      [13,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.194,-4.934],[4.166,-2.988]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.5,0.61],[4.58,6.41,0.58],[7.31,9.13,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.77,
    sill: true,
    ledge: 4.02,
    top: {"center":2.85,"width":4.62,"peak":13.43,"eave":9.62,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.128,3.025],[-1.194,-4.934]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.45,0.505],[4.53,6.32,0.505],[7.22,9.01,0.505]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-42-amsterdam",
  name: "Bloemstraat 42 (Amsterdam)",
  description: "Bloemstraat 42 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01161/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
