// Herman Heijermansweg 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138794",
  origin: [120805.71,484289.92],
  groundHeight: 43.819,
  groundSamplePoints: [[6.709,-0.598],[6.865,1.145],[6.553,-2.341],[7.754,-0.691]],
  groundNapM: 0.829,
  courts: 0,
  parts: [
  {
    vertices: [
      [-5.046,3.974,-0.55],
      [5.672,3.015,-0.55],
      [5.048,-3.959,-0.55],
      [-5.669,-3.0,-0.55],
      [0.454,3.481,-0.55],
      [-0.184,-3.49,-0.55],
      [-0.184,-3.49,10.398],
      [5.048,-3.959,7.172],
      [-5.046,3.974,7.005],
      [-5.669,-3.0,6.991],
      [5.672,3.015,7.204],
      [0.454,3.481,10.422],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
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
      [6,7,11],
      [10,11,7],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.052,-3.964],[5.676,3.009]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.45,0.72],[4.64,6.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.46,
    sill: false,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "herman-heijermansweg-31-amsterdam",
  name: "Herman Heijermansweg 31",
  description: "De gevel aan de waterzijde is circa 7,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000000/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
