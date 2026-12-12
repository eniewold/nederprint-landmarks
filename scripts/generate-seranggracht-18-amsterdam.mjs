// Seranggracht 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122154",
  origin: [124043.14,487863.45],
  groundHeight: 43.351,
  groundSamplePoints: [[6.675,-1.949],[6.994,-0.857],[6.357,-3.041],[7.683,-2.244]],
  groundNapM: 0.361,
  parts: [
  {
    vertices: [
      [4.743,-3.754,-0.55],
      [-6.015,-0.613,-0.55],
      [-4.74,3.754,-0.55],
      [6.017,0.613,-0.55],
      [-6.015,-0.613,13.065],
      [4.743,-3.754,13.017],
      [6.017,0.613,13.011],
      [-4.74,3.754,13.06],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[4.742,-3.755],[6.017,0.613]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.27,0.65],[7.28,9.3,0.65],[10.31,12.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.97,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-18-amsterdam",
  name: "Seranggracht 18",
  description: "De gevel aan de waterzijde is circa 4,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02816/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
