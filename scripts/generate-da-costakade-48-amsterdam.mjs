// Da Costakade 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153145",
  origin: [119870.02,487091.41],
  groundHeight: 43.912,
  groundSamplePoints: [[9.821,-0.37],[9.934,1.135],[9.709,-1.875],[10.868,-0.448]],
  groundNapM: 0.922,
  parts: [
  {
    vertices: [
      [-8.395,3.265,-0.55],
      [8.7,2.74,-0.55],
      [8.251,-3.281,-0.55],
      [-8.58,-2.755,-0.55],
      [-5.736,3.183,-0.55],
      [-5.755,-2.844,-0.55],
      [-5.736,3.183,4.138],
      [-8.395,3.265,3.17],
      [8.7,2.74,15.554],
      [-5.736,3.183,15.883],
      [-8.58,-2.755,3.203],
      [-5.755,-2.844,4.232],
      [-5.755,-2.844,15.875],
      [8.251,-3.281,15.556],
    ],
    faces: [
      [3,0,4],
      [4,1,2],
      [4,5,3],
      [5,4,2],
      [0,7,4],
      [6,4,7],
      [6,9,8],
      [1,4,6],
      [6,8,1],
      [10,3,5],
      [5,11,10],
      [9,6,11],
      [11,12,9],
      [1,8,2],
      [13,2,8],
      [7,0,3],
      [3,10,7],
      [11,5,2],
      [11,13,12],
      [13,11,2],
      [11,6,10],
      [7,10,6],
      [8,9,13],
      [12,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.25,-3.28],[8.7,2.741]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.42,0.72],[4.61,7.27,0.65],[8.28,10.94,0.65],[11.95,14.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.53,
    sill: false,
    ledge: 4.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-48-amsterdam",
  name: "Da Costakade 48",
  description: "De gevel aan de waterzijde is circa 6,04 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00600/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
