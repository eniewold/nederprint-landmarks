// Vlakkerweg 43–55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108983",
  origin: [121858.62,490839.15],
  groundHeight: 44.822,
  groundSamplePoints: [[4.467,5.714],[7.299,3.499],[5.114,6.541],[7.946,4.326]],
  groundNapM: 1.832,
  parts: [
  {
    vertices: [
      [9.297,0.215,-0.55],
      [2.527,-8.441,-0.55],
      [-0.626,-5.965,-0.55],
      [-1.7,-7.304,-0.55],
      [-6.725,-3.384,-0.55],
      [-5.65,-2.043,-0.55],
      [-8.806,0.415,-0.55],
      [-2.031,9.076,-0.55],
      [-1.7,-7.304,10.988],
      [-0.626,-5.965,10.984],
      [-8.806,0.415,10.966],
      [-5.65,-2.043,10.973],
      [-2.031,9.076,10.936],
      [2.527,-8.441,10.99],
      [9.297,0.215,10.96],
      [-6.725,-3.384,10.978],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [7,0,2],
      [3,5,2],
      [5,7,2],
      [2,9,3],
      [8,3,9],
      [10,6,5],
      [5,11,10],
      [12,7,6],
      [6,10,12],
      [0,14,1],
      [13,1,14],
      [9,2,1],
      [1,13,9],
      [11,5,4],
      [4,15,11],
      [15,4,3],
      [3,8,15],
      [7,12,0],
      [14,0,12],
      [9,13,14],
      [15,8,11],
      [12,10,11],
      [9,14,12],
      [9,11,8],
      [9,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.3,0.221],[-2.029,9.081]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.81,2.82,0.72],[3.75,5.25,0.65],[6.53,8.03,0.65],[9.04,10.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.9,
    sill: false,
    ledge: 3.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-4355-amsterdam",
  name: "Vlakkerweg 43–55",
  description: "De gevel aan de waterzijde is circa 14,38 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00738/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
