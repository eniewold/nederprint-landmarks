// Mezquitalaan 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061260",
  origin: [117203.94,487022.05],
  groundHeight: 42.561,
  groundSamplePoints: [[2.139,-4.418]],
  groundNapM: -0.429,
  parts: [
  {
    vertices: [
      [-1.033,3.584,-0.55],
      [-1.043,3.681,-0.55],
      [0.657,3.874,-0.55],
      [0.669,3.775,-0.55],
      [3.458,4.093,-0.55],
      [4.242,-2.811,-0.55],
      [-4.774,-3.829,-0.55],
      [-2.849,3.378,-0.55],
      [0.669,3.775,8.903],
      [0.657,3.874,8.917],
      [3.458,4.093,8.932],
      [-1.043,3.681,8.9],
      [-1.033,3.584,8.886],
      [-2.849,3.378,8.867],
      [-4.774,-3.829,7.84],
      [4.242,-2.811,7.932],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [0,5,6],
      [5,0,3],
      [2,9,8],
      [8,3,2],
      [3,8,4],
      [10,4,8],
      [12,1,0],
      [1,12,11],
      [1,11,2],
      [9,2,11],
      [7,13,0],
      [12,0,13],
      [14,7,6],
      [7,14,13],
      [14,6,5],
      [5,15,14],
      [4,10,15],
      [15,5,4],
      [13,14,12],
      [9,11,8],
      [15,10,8],
      [15,12,14],
      [12,8,11],
      [12,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.457,4.081],[-2.85,3.366]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.53,0.65],[6.54,8.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.8,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-19-amsterdam",
  name: "Mezquitalaan 19",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00902/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
