// Wethouder De Vriesplantsoen 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012064656",
  origin: [128215.95,478546.16],
  groundHeight: 42.106,
  groundSamplePoints: [[1.369,8.345],[0.858,8.346],[1.88,8.345],[1.37,9.395]],
  groundNapM: -0.884,
  parts: [
  {
    vertices: [
      [-0.365,4.086,-0.55],
      [0.344,4.796,-0.55],
      [0.346,6.984,-0.55],
      [2.39,6.983,-0.55],
      [2.381,-5.504,-0.55],
      [-2.717,-5.505,-0.55],
      [-2.71,4.087,-0.55],
      [2.389,4.511,-0.55],
      [0.033,4.484,-0.55],
      [-2.714,-2.082,-0.55],
      [2.384,-2.069,-0.55],
      [2.39,6.983,2.418],
      [0.346,6.984,2.442],
      [2.381,-5.504,5.611],
      [2.384,-2.069,8.977],
      [-0.365,4.086,2.834],
      [-2.71,4.087,2.833],
      [-2.714,-2.082,8.991],
      [-2.717,-5.505,5.636],
      [2.389,4.511,2.409],
      [0.033,4.484,2.436],
      [0.344,4.796,2.434],
    ],
    faces: [
      [4,5,9],
      [9,6,0],
      [1,2,3],
      [0,7,10],
      [10,4,9],
      [7,0,8],
      [7,1,3],
      [0,10,9],
      [7,8,1],
      [2,12,11],
      [11,3,2],
      [10,14,13],
      [13,4,10],
      [6,16,0],
      [15,0,16],
      [16,6,9],
      [9,17,16],
      [18,9,5],
      [9,18,17],
      [13,5,4],
      [5,13,18],
      [3,11,19],
      [19,7,3],
      [7,19,10],
      [14,10,19],
      [0,15,20],
      [20,8,0],
      [21,1,8],
      [8,20,21],
      [21,2,1],
      [2,21,12],
      [14,17,13],
      [18,13,17],
      [17,14,15],
      [15,16,17],
      [19,20,15],
      [19,15,14],
      [19,11,21],
      [21,20,19],
      [12,21,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.39,6.994],[0.345,6.996]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-vriesplantsoen-65-amsterdam",
  name: "Wethouder De Vriesplantsoen 65",
  description: "De gevel aan de waterzijde is circa 2,05 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00312/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
