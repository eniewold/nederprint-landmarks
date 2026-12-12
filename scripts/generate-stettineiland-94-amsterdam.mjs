// Stettineiland 94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249603",
  origin: [120529.18,489767.17],
  groundHeight: 42.768,
  groundSamplePoints: [[5.367,-6.412],[4.441,-7.187],[6.293,-5.638]],
  groundNapM: -0.222,
  parts: [
  {
    vertices: [
      [-5.899,2.811,-0.55],
      [-1.954,6.102,-0.55],
      [5.679,-3.019,-0.55],
      [1.975,-6.117,-0.55],
      [-5.391,2.688,-0.55],
      [-5.628,2.487,-0.55],
      [-0.295,4.121,-0.55],
      [-4.246,1.318,-0.55],
      [2.832,0.383,-0.55],
      [-0.873,-2.713,-0.55],
      [-1.954,6.102,7.893],
      [-5.899,2.811,7.946],
      [-5.628,2.487,7.944],
      [-5.391,2.688,7.941],
      [1.975,-6.117,10.779],
      [5.679,-3.019,10.782],
      [2.832,0.383,14.799],
      [-4.246,1.318,7.929],
      [-0.295,4.121,7.877],
      [-0.295,4.121,10.436],
      [-4.246,1.318,10.094],
      [-0.873,-2.713,14.799],
    ],
    faces: [
      [4,1,6],
      [8,2,3],
      [6,7,4],
      [4,5,0],
      [9,8,3],
      [1,4,0],
      [8,9,6],
      [7,6,9],
      [0,11,10],
      [10,1,0],
      [12,0,5],
      [0,12,11],
      [13,5,4],
      [5,13,12],
      [14,3,2],
      [2,15,14],
      [8,16,15],
      [15,2,8],
      [17,4,7],
      [4,17,13],
      [1,10,18],
      [18,6,1],
      [17,20,18],
      [19,18,20],
      [17,7,9],
      [17,21,20],
      [21,17,9],
      [18,19,16],
      [8,6,18],
      [18,16,8],
      [14,9,3],
      [9,14,21],
      [11,12,13],
      [18,10,13],
      [13,17,18],
      [11,13,10],
      [19,20,21],
      [21,16,19],
      [15,16,14],
      [21,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.975,-6.12],[5.679,-3.022]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.72],[3.81,5.39,0.65],[6.4,7.99,0.65],[9.0,10.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.22,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-94-amsterdam",
  name: "Stettineiland 94",
  description: "De gevel aan de waterzijde is circa 4,83 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00983/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
