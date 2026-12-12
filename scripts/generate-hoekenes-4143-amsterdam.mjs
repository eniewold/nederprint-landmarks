// Hoekenes 41–43 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012079713",
  origin: [114991.12,485812.29],
  groundHeight: 42.701,
  groundSamplePoints: [[0.679,-10.289],[-5.434,8.808]],
  groundNapM: -0.289,
  parts: [
  {
    vertices: [
      [7.434,-6.758,-0.55],
      [-2.112,-9.766,-0.55],
      [-7.426,6.768,-0.55],
      [2.134,9.715,-0.55],
      [-2.112,-9.766,14.507],
      [7.434,-6.758,14.41],
      [2.134,9.715,14.415],
      [-7.426,6.768,14.511],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.427,6.781],[-2.113,-9.753]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.73,0.72],[3.92,5.64,0.65],[6.65,8.37,0.65],[9.38,11.1,0.65],[12.11,13.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.47,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-4143-amsterdam",
  name: "Hoekenes 41–43",
  description: "De gevel aan de waterzijde is circa 17,37 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00719/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
