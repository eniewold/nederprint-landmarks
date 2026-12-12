// Lamonggracht 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012080700",
  origin: [123680.19,487996.15],
  groundHeight: 43.838,
  groundSamplePoints: [[6.094,-1.754],[6.419,-0.624],[5.769,-2.885],[7.104,-2.044]],
  groundNapM: 0.848,
  parts: [
  {
    vertices: [
      [-4.17,-1.244,-0.55],
      [-4.014,3.585,-0.55],
      [5.449,0.866,-0.55],
      [4.149,-3.657,-0.55],
      [-4.17,-1.244,14.746],
      [4.149,-3.657,14.767],
      [5.449,0.866,14.744],
      [-4.014,3.585,14.72],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,2],
      [6,2,7],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.147,-3.642],[5.447,0.88]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.74,0.65],[6.75,8.51,0.65],[9.52,11.29,0.65],[12.3,14.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.71,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-6-amsterdam",
  name: "Lamonggracht 6",
  description: "De gevel aan de waterzijde is circa 4,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02518/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
