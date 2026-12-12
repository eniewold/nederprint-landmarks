// Looiersgracht 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168829",
  origin: [120549.46,486832.06],
  groundHeight: 43.173,
  groundSamplePoints: [[-3.31,6.346],[-2.171,6.942],[-4.448,5.751],[-3.796,7.277]],
  groundNapM: 0.183,
  parts: [
  {
    vertices: [
      [-4.961,3.955,-0.55],
      [4.969,-4.009,-0.55],
      [0.388,-6.337,-0.55],
      [2.995,-5.013,-0.55],
      [2.032,-5.503,-0.55],
      [-0.371,6.302,-0.55],
      [3.596,-1.359,-0.55],
      [2.995,-5.013,14.133],
      [4.969,-4.009,10.376],
      [-4.961,3.955,12.456],
      [0.388,-6.337,12.474],
      [-0.371,6.302,12.393],
      [-1.399,3.356,14.236],
      [-1.399,3.356,12.424],
      [-2.586,3.125,12.438],
      [-0.299,3.568,12.411],
      [3.596,-1.359,12.407],
      [3.596,-1.359,10.379],
      [2.032,-5.503,12.452],
      [2.229,-1.334,12.42],
    ],
    faces: [
      [6,2,0],
      [6,0,5],
      [6,1,3],
      [2,6,4],
      [4,6,3],
      [8,3,1],
      [3,8,7],
      [9,0,2],
      [2,10,9],
      [0,9,11],
      [11,5,0],
      [13,14,12],
      [12,15,13],
      [5,11,17],
      [17,6,5],
      [16,17,11],
      [6,17,8],
      [8,1,6],
      [18,2,4],
      [2,18,10],
      [18,4,3],
      [3,7,18],
      [17,16,19],
      [10,18,14],
      [19,16,15],
      [9,10,14],
      [11,15,16],
      [9,14,11],
      [15,11,13],
      [13,11,14],
      [7,12,14],
      [14,18,7],
      [19,15,12],
      [8,17,19],
      [19,12,7],
      [7,8,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.407,6.341],[-4.961,3.959]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.33,0.72],[4.41,6.25,0.58],[7.15,8.99,0.58],[9.89,11.73,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.37,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "looiersgracht-25-amsterdam",
  name: "Looiersgracht 25",
  description: "De gevel aan de waterzijde is circa 5,14 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track04_Sphere_00093/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
