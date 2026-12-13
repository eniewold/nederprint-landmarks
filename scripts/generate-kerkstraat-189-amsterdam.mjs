// Kerkstraat 189 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176153",
  origin: [121140.2,486276.26],
  groundHeight: 43.759,
  groundSamplePoints: [[2.213,9.669],[3.348,9.417],[1.078,9.921],[2.44,10.694]],
  groundNapM: 0.769,
  parts: [
  {
    vertices: [
      [-0.349,8.867,-0.55],
      [4.19,7.859,-0.55],
      [0.339,-8.859,-0.55],
      [-4.191,-7.799,-0.55],
      [2.33,8.272,-0.55],
      [-1.623,-8.4,-0.55],
      [-1.623,-8.4,11.967],
      [0.339,-8.859,9.401],
      [-0.349,8.867,8.585],
      [-4.191,-7.799,8.555],
      [4.19,7.859,9.71],
      [2.33,8.272,12.137],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [7,5,2],
      [5,7,6],
      [9,0,3],
      [0,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,7],
      [7,2,1],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [11,8,9],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.191,-7.811],[0.338,-8.871]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.04,0.72],[4.23,6.18,0.65],[7.19,9.13,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.77,
    sill: false,
    ledge: 3.56,
    top: {"center":2.33,"width":3.57,"peak":12.16,"eave":9.62,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.19,7.847],[-0.35,8.855]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.05,0.72],[4.24,6.2,0.65],[7.21,9.16,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-189-amsterdam",
  name: "Kerkstraat 189 (Amsterdam)",
  description: "Kerkstraat 189 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/12/29/TMX7316010203-002364/pano_0002_000369/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
