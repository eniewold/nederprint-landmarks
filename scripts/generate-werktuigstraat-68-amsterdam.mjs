// Werktuigstraat 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249207",
  origin: [121825.99,491239.1],
  groundHeight: 44.274,
  groundSamplePoints: [[1.325,4.787],[0.311,5.067],[2.339,4.506],[1.605,5.798]],
  groundNapM: 1.284,
  parts: [
  {
    vertices: [
      [1.065,-4.028,-0.55],
      [-2.991,-2.906,-0.55],
      [-1.062,4.062,-0.55],
      [2.992,2.939,-0.55],
      [-2.991,-2.906,6.772],
      [1.065,-4.028,6.748],
      [2.992,2.939,6.921],
      [-1.062,4.062,6.945],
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
    line: [[2.992,2.924],[-1.063,4.047]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.88,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "werktuigstraat-68-amsterdam",
  name: "Werktuigstraat 68",
  description: "De gevel aan de waterzijde is circa 4,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02405/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
