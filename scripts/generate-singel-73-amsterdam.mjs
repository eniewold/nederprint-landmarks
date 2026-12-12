// Singel 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175233",
  origin: [121274.76,487733.86],
  groundHeight: 43.727,
  groundSamplePoints: [[-3.727,3.154],[-4.196,2.477],[-3.259,3.831],[-4.591,3.751]],
  groundNapM: 0.737,
  parts: [
  {
    vertices: [
      [-3.553,1.016,-0.55],
      [-1.678,3.726,-0.55],
      [3.612,-1.025,-0.55],
      [1.515,-3.735,-0.55],
      [2.488,-2.478,-0.55],
      [-2.586,2.415,-0.55],
      [-2.586,2.415,11.668],
      [-3.553,1.016,9.276],
      [-1.678,3.726,9.131],
      [3.612,-1.025,8.814],
      [1.515,-3.735,9.503],
      [2.488,-2.478,11.757],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [7,5,0],
      [5,7,6],
      [8,1,5],
      [5,6,8],
      [1,8,9],
      [9,2,1],
      [7,0,3],
      [3,10,7],
      [4,11,10],
      [10,3,4],
      [2,9,4],
      [11,4,9],
      [10,11,6],
      [6,7,10],
      [8,6,11],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.68,3.74],[-3.555,1.031]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.62,0.72],[3.7,5.02,0.58],[5.92,7.24,0.58],[8.14,9.47,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.11,
    sill: true,
    ledge: 3.14,
    top: {"center":1.65,"width":2.21,"peak":14.7,"eave":9.96,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-73-amsterdam",
  name: "Singel 73",
  description: "De gevel aan de waterzijde is circa 3,29 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00006/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
