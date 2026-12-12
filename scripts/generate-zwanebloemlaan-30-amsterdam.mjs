// Zwanebloemlaan 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012112249",
  origin: [127985.34,485436.58],
  groundHeight: 43.878,
  groundSamplePoints: [[4.521,5.145],[5.479,4.304],[3.563,5.986],[5.214,5.934]],
  groundNapM: 0.888,
  parts: [
  {
    vertices: [
      [1.715,5.809,-0.55],
      [5.548,2.444,-0.55],
      [-1.715,-5.817,-0.55],
      [-5.548,-2.454,-0.55],
      [5.548,2.444,8.715],
      [1.715,5.809,8.721],
      [-1.715,-5.817,8.489],
      [-5.548,-2.454,8.495],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.547,2.448],[1.714,5.812]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.44,0.65],[6.45,8.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.67,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-30-amsterdam",
  name: "Zwanebloemlaan 30",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00841/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
