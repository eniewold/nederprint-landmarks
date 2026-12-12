// August Vermeylenstraat 46–48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062058",
  origin: [117282.45,487311.9],
  groundHeight: 42.641,
  groundSamplePoints: [[1.695,5.8],[1.963,6.816]],
  groundNapM: -0.349,
  parts: [
  {
    vertices: [
      [3.94,-5.279,-0.55],
      [-1.346,-3.882,-0.55],
      [-1.647,-5.022,-0.55],
      [-5.927,-3.894,-0.55],
      [-6.021,-3.841,-0.55],
      [-3.482,5.782,-0.55],
      [6.184,3.231,-0.55],
      [-1.346,-3.882,8.005],
      [3.94,-5.279,8.042],
      [6.184,3.231,8.02],
      [-1.647,-5.022,8.008],
      [-3.482,5.782,7.952],
      [-5.927,-3.894,7.978],
      [-6.021,-3.841,7.977],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [1,6,0],
      [4,1,3],
      [6,1,5],
      [7,1,0],
      [0,8,7],
      [6,9,0],
      [8,0,9],
      [1,7,2],
      [10,2,7],
      [5,11,6],
      [9,6,11],
      [12,3,2],
      [2,10,12],
      [11,5,4],
      [4,13,11],
      [13,4,3],
      [3,12,13],
      [9,11,7],
      [7,8,9],
      [12,10,7],
      [11,13,7],
      [12,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.482,5.77],[-6.028,-3.879]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.68,0.72],[4.87,7.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.92,
    sill: false,
    ledge: 4.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "august-vermeylenstraat-4648-amsterdam",
  name: "August Vermeylenstraat 46–48",
  description: "De gevel aan de waterzijde is circa 9,98 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000890/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
