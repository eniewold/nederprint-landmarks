// Johan Coltermanpad 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239327",
  origin: [115341.19,488171.94],
  groundHeight: 42.318,
  groundSamplePoints: [[-0.14,7.61],[1.283,7.639],[-1.563,7.58],[-0.162,8.66]],
  groundNapM: -0.672,
  parts: [
  {
    vertices: [
      [-2.955,6.205,-0.55],
      [2.737,6.323,-0.55],
      [2.949,-6.205,-0.55],
      [-2.734,-6.318,-0.55],
      [-2.777,-3.873,-0.55],
      [2.908,-3.773,-0.55],
      [-2.955,6.205,8.918],
      [-2.777,-3.873,3.077],
      [-2.777,-3.873,8.781],
      [2.908,-3.773,3.078],
      [2.908,-3.773,8.773],
      [2.737,6.323,8.91],
      [-2.734,-6.318,3.198],
      [2.949,-6.205,3.199],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [0,6,11],
      [11,1,0],
      [1,11,9],
      [9,5,1],
      [10,9,11],
      [7,4,3],
      [3,12,7],
      [12,3,2],
      [2,13,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,11,6],
      [7,12,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.734,6.319],[-2.958,6.201]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.74,0.72],[3.93,5.58,0.65],[6.59,8.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.87,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-15-amsterdam",
  name: "Johan Coltermanpad 15",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003855/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
