// Bloemgracht 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168709",
  origin: [120647.74,487616.38],
  groundHeight: 43.482,
  groundSamplePoints: [[2.643,-7.403],[3.635,-7.052],[1.651,-7.754],[2.993,-8.393]],
  groundNapM: 0.492,
  parts: [
  {
    vertices: [
      [3.331,-5.72,-0.55],
      [0.211,-6.823,-0.55],
      [-4.177,5.423,-0.55],
      [-0.215,6.841,-0.55],
      [4.162,-5.376,-0.55],
      [4.162,-5.376,14.989],
      [-0.215,6.841,15.115],
      [3.331,-5.72,14.998],
      [-4.177,5.423,15.161],
      [0.211,-6.823,15.034],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [3,0,2],
      [3,6,5],
      [5,4,3],
      [5,0,4],
      [0,5,7],
      [2,8,6],
      [6,3,2],
      [9,2,1],
      [2,9,8],
      [7,1,0],
      [1,7,9],
      [6,8,7],
      [7,5,6],
      [9,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.209,-6.832],[4.177,-5.429]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.13,0.72],[5.21,7.65,0.58],[8.55,10.98,0.58],[11.88,14.32,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.96,
    sill: true,
    ledge: 4.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-16-amsterdam",
  name: "Bloemgracht 16",
  description: "De gevel aan de waterzijde is circa 4,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00825/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
