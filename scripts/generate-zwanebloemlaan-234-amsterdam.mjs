// Zwanebloemlaan 234 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135371",
  origin: [128335.63,485128.29],
  groundHeight: 43.878,
  groundSamplePoints: [[4.853,5.525],[4.023,6.254],[5.684,4.796],[5.546,6.314]],
  groundNapM: 0.888,
  parts: [
  {
    vertices: [
      [2.302,5.966,-0.55],
      [5.624,3.048,-0.55],
      [-2.292,-5.964,-0.55],
      [-5.613,-3.047,-0.55],
      [5.624,3.048,11.794],
      [2.302,5.966,11.81],
      [-2.292,-5.964,11.652],
      [-5.613,-3.047,11.668],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.623,3.052],[2.302,5.969]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.76,0.72],[3.95,5.66,0.65],[6.67,8.39,0.65],[9.4,11.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.75,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-234-amsterdam",
  name: "Zwanebloemlaan 234",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00935/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
