// Violette Corneliushof 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248114",
  origin: [128803.17,485358.89],
  groundHeight: 44.588,
  groundSamplePoints: [[-5.292,1.09],[1.854,-5.022]],
  groundNapM: 1.598,
  parts: [
  {
    vertices: [
      [-0.874,-6.083,-0.55],
      [-6.024,-1.786,-0.55],
      [0.952,6.136,-0.55],
      [5.984,1.713,-0.55],
      [-0.625,-5.799,-0.55],
      [-1.819,-5.294,-0.55],
      [-1.819,-5.294,3.107],
      [-0.874,-6.083,3.089],
      [-0.625,-5.799,3.126],
      [0.952,6.136,9.112],
      [-6.024,-1.786,8.965],
      [-1.819,-5.294,8.865],
      [5.984,1.713,8.987],
      [-1.49,-4.933,3.155],
      [-1.49,-4.933,8.871],
      [-0.625,-5.799,8.847],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [5,3,4],
      [3,5,2],
      [7,5,0],
      [5,7,6],
      [4,8,7],
      [7,0,4],
      [10,2,1],
      [2,10,9],
      [6,1,5],
      [6,11,10],
      [1,6,10],
      [2,9,12],
      [12,3,2],
      [13,14,11],
      [11,6,13],
      [15,13,8],
      [13,15,14],
      [3,12,8],
      [8,4,3],
      [15,8,12],
      [6,7,8],
      [8,13,6],
      [10,11,14],
      [12,9,14],
      [14,15,12],
      [10,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.023,-1.783],[-0.874,-6.079]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.55,0.65],[6.56,8.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.83,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "violette-corneliushof-1-amsterdam",
  name: "Violette Corneliushof 1",
  description: "De gevel aan de waterzijde is circa 6,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000614/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
