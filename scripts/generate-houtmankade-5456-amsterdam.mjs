// Houtmankade 54–56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012149556",
  origin: [120715.85,489009.39],
  groundHeight: 44.32,
  groundSamplePoints: [[7.51,-2.296],[7.087,-3.678],[7.934,-0.914],[8.514,-2.603]],
  groundNapM: 1.33,
  parts: [
  {
    vertices: [
      [-5.363,4.674,-0.55],
      [7.067,0.867,-0.55],
      [5.374,-4.66,-0.55],
      [-7.057,-0.853,-0.55],
      [7.067,0.867,14.486],
      [-5.363,4.674,14.423],
      [5.374,-4.66,14.488],
      [-7.057,-0.853,14.426],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.373,-4.664],[7.066,0.863]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.73,2.93,0.72],[3.7,5.42,0.65],[6.47,8.19,0.65],[9.2,10.92,0.65],[11.81,13.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.45,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-5456-amsterdam",
  name: "Houtmankade 54–56",
  description: "De gevel aan de waterzijde is circa 5,78 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-48-55_00722/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
