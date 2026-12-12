// Westzaanstraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012085057",
  origin: [120595.82,489070.74],
  groundHeight: 44.529,
  groundSamplePoints: [[3.266,14.958],[4.922,14.594],[1.611,15.321],[3.492,15.983]],
  groundNapM: 1.539,
  parts: [
  {
    vertices: [
      [6.289,12.916,-0.55],
      [0.346,-14.362,-0.55],
      [-6.128,-12.943,-0.55],
      [-6.102,-12.821,-0.55],
      [-6.256,-12.789,-0.55],
      [-0.341,14.334,-0.55],
      [-0.228,14.306,-0.55],
      [0.346,-14.362,10.719],
      [6.289,12.916,10.715],
      [-0.228,14.306,10.565],
      [-0.341,14.334,10.562],
      [-6.102,-12.821,10.57],
      [-6.128,-12.943,10.57],
      [-6.256,-12.789,10.566],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [3,0,1],
      [4,6,3],
      [0,3,6],
      [0,8,1],
      [7,1,8],
      [5,10,6],
      [9,6,10],
      [6,9,0],
      [8,0,9],
      [2,11,3],
      [11,2,12],
      [12,2,1],
      [1,7,12],
      [10,5,4],
      [4,13,10],
      [13,4,3],
      [3,11,13],
      [9,10,13],
      [7,8,11],
      [11,12,7],
      [9,13,11],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.288,12.912],[-0.334,14.366]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.3,0.72],[4.49,6.7,0.65],[7.71,9.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.55,
    sill: false,
    ledge: 3.82,
  },
  {
    line: [[0.345,-14.365],[6.288,12.912]],
    margin: 0.71,
    bays: 9,
    entrance: -1,
    storeys: [[0.53,3.34,0.65],[4.53,6.78,0.65],[7.79,10.03,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westzaanstraat-2-amsterdam",
  name: "Westzaanstraat 2",
  description: "De gevel aan de waterzijde is circa 6,78 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00295/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
