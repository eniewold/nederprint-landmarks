// Admiralengracht 207 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012080838",
  origin: [118840.18,487080.45],
  groundHeight: 43.594,
  groundSamplePoints: [[5.832,1.045],[6.147,-0.702],[5.516,2.791],[6.865,1.232]],
  groundNapM: 0.604,
  parts: [
  {
    vertices: [
      [5.135,-2.695,-0.55],
      [-3.867,-4.311,-0.55],
      [-5.122,2.678,-0.55],
      [3.872,4.291,-0.55],
      [-0.185,3.563,-0.55],
      [-2.672,-4.095,-0.55],
      [-0.185,3.563,14.873],
      [-0.185,3.563,12.293],
      [-2.672,-4.095,12.302],
      [-2.672,-4.095,15.241],
      [5.135,-2.695,14.984],
      [-5.122,2.678,12.319],
      [-3.867,-4.311,12.309],
      [3.872,4.291,14.739],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [6,7,8],
      [8,9,6],
      [8,5,0],
      [8,10,9],
      [10,8,0],
      [12,2,1],
      [2,12,11],
      [8,1,5],
      [1,8,12],
      [3,13,0],
      [10,0,13],
      [7,6,13],
      [3,4,7],
      [7,13,3],
      [2,11,7],
      [7,4,2],
      [9,10,6],
      [13,6,10],
      [12,8,11],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.134,-2.688],[3.872,4.298]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.75,0.65],[6.76,8.54,0.65],[9.55,11.33,0.65],[12.34,14.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.75,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-207-amsterdam",
  name: "Admiralengracht 207",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00156/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
