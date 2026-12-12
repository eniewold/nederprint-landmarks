// Balboastraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075573",
  origin: [118858.03,486982.34],
  groundHeight: 43.429,
  groundSamplePoints: [[5.686,1.021],[6.027,-0.881],[5.345,2.923],[6.72,1.207]],
  groundNapM: 0.439,
  parts: [
  {
    vertices: [
      [5.041,-3.028,-0.55],
      [-3.668,-4.588,-0.55],
      [-5.032,3.017,-0.55],
      [3.676,4.58,-0.55],
      [0.377,-3.864,-0.55],
      [-3.942,-3.064,-0.55],
      [3.676,4.58,14.662],
      [-5.032,3.017,14.711],
      [-3.942,-3.064,12.448],
      [-3.942,-3.064,14.764],
      [-0.499,-2.423,12.394],
      [-0.499,-2.423,14.744],
      [5.041,-3.028,14.728],
      [-3.668,-4.588,12.547],
      [0.377,-3.864,12.485],
      [0.377,-3.864,14.755],
    ],
    faces: [
      [4,3,0],
      [5,4,1],
      [4,2,3],
      [2,4,5],
      [2,7,6],
      [6,3,2],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [11,8,10],
      [8,11,9],
      [3,6,0],
      [12,0,6],
      [8,5,1],
      [1,13,8],
      [11,10,14],
      [14,15,11],
      [14,4,0],
      [14,12,15],
      [12,14,0],
      [14,1,4],
      [1,14,13],
      [7,9,11],
      [12,6,11],
      [11,15,12],
      [7,11,6],
      [10,8,13],
      [13,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.04,-3.021],[3.675,4.587]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.71,0.65],[6.72,8.47,0.65],[9.48,11.23,0.65],[12.24,14.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.64,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "balboastraat-2-amsterdam",
  name: "Balboastraat 2",
  description: "De gevel aan de waterzijde is circa 7,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00136/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
