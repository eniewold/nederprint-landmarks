// Houtmankade 48–52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012130217",
  origin: [120717.55,489014.92],
  groundHeight: 44.336,
  groundSamplePoints: [[7.504,-2.3],[7.927,-0.918],[7.08,-3.681],[8.508,-2.607]],
  groundNapM: 1.346,
  parts: [
  {
    vertices: [
      [-5.371,4.671,-0.55],
      [7.06,0.863,-0.55],
      [5.367,-4.663,-0.55],
      [-7.063,-0.856,-0.55],
      [-4.825,-1.541,-0.55],
      [4.151,-4.291,-0.55],
      [5.367,-4.663,11.672],
      [7.06,0.863,11.645],
      [-5.371,4.671,11.589],
      [-7.063,-0.856,11.617],
      [4.151,-4.291,11.667],
      [-4.825,-1.541,14.378],
      [-4.825,-1.541,11.627],
      [4.151,-4.291,14.385],
      [4.647,-3.611,11.664],
      [4.647,-3.611,14.32],
      [-5.564,-0.683,14.328],
      [-5.564,-0.683,11.62],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [1,5,4],
      [1,4,0],
      [1,7,2],
      [6,2,7],
      [8,0,3],
      [3,9,8],
      [0,8,1],
      [7,1,8],
      [10,5,2],
      [2,6,10],
      [12,4,5],
      [10,13,11],
      [10,12,5],
      [12,10,11],
      [14,15,10],
      [13,10,15],
      [16,17,12],
      [12,11,16],
      [9,3,4],
      [4,12,9],
      [17,16,14],
      [15,14,16],
      [9,12,17],
      [7,8,17],
      [14,10,6],
      [9,17,8],
      [14,6,7],
      [7,17,14],
      [11,13,15],
      [15,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.366,-4.667],[7.06,0.859]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.74,2.92,0.72],[3.77,5.45,0.65],[6.55,8.23,0.65],[9.27,10.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.61,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-4852-amsterdam",
  name: "Houtmankade 48–52",
  description: "De gevel aan de waterzijde is circa 5,78 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-48-55_00721/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
