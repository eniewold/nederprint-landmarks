// Leidsebosje 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012243136",
  origin: [120498.52,486284.55],
  groundHeight: 44.634,
  groundSamplePoints: [[2.837,2.964],[1.419,4.324],[4.256,1.604],[3.564,3.722]],
  groundNapM: 1.644,
  parts: [
  {
    vertices: [
      [-4.744,0.76,-0.55],
      [-0.938,4.717,-0.55],
      [4.737,-0.724,-0.55],
      [0.922,-4.71,-0.55],
      [-0.938,4.717,3.24],
      [-4.744,0.76,3.189],
      [-2.546,0.724,4.308],
      [-2.546,0.724,3.202],
      [0.863,-2.666,3.199],
      [0.863,-2.666,4.283],
      [4.737,-0.724,3.236],
      [0.922,-4.71,3.185],
      [-0.707,2.554,4.338],
      [-0.707,2.554,3.226],
      [2.97,-0.427,3.227],
      [2.97,-0.427,4.318],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [9,7,8],
      [7,9,6],
      [1,4,10],
      [10,2,1],
      [11,0,3],
      [0,11,5],
      [2,10,11],
      [11,3,2],
      [7,6,13],
      [12,13,6],
      [14,15,9],
      [9,8,14],
      [13,12,15],
      [15,14,13],
      [7,5,11],
      [5,7,4],
      [8,7,11],
      [13,4,7],
      [8,11,10],
      [4,13,14],
      [14,8,10],
      [10,4,14],
      [6,9,12],
      [15,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.74,-0.731],[-0.934,4.71]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.55,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.934,4.71],[-4.741,0.753]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.52,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsebosje-2-amsterdam",
  name: "Leidsebosje 2",
  description: "De gevel aan de waterzijde is circa 7,86 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000121/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
