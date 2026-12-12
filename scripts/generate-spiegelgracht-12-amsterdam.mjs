// Spiegelgracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177053",
  origin: [120941.67,486180.29],
  groundHeight: 43.667,
  groundSamplePoints: [[6.693,-3.746],[6.089,-4.716],[7.297,-2.777],[7.584,-4.302]],
  groundNapM: 0.677,
  parts: [
  {
    vertices: [
      [6.769,-1.156,-0.55],
      [4.339,-4.977,-0.55],
      [-6.67,1.019,-0.55],
      [-4.492,5.021,-0.55],
      [6.754,-1.1,-0.55],
      [6.297,-1.897,-0.55],
      [3.523,0.659,-0.55],
      [3.523,0.659,14.77],
      [3.523,0.659,13.568],
      [-4.492,5.021,14.777],
      [6.754,-1.1,13.397],
      [4.339,-4.977,14.808],
      [6.297,-1.897,14.775],
      [-6.67,1.019,14.818],
      [6.769,-1.156,13.459],
      [2.343,0.415,14.778],
    ],
    faces: [
      [6,1,2],
      [2,3,6],
      [5,4,0],
      [1,6,5],
      [4,5,6],
      [3,9,8],
      [8,6,3],
      [7,8,9],
      [6,8,10],
      [10,4,6],
      [5,12,1],
      [11,1,12],
      [9,3,2],
      [2,13,9],
      [11,2,1],
      [2,11,13],
      [4,10,0],
      [14,0,10],
      [0,14,5],
      [12,5,14],
      [8,7,15],
      [11,12,15],
      [9,13,15],
      [15,7,9],
      [11,15,13],
      [14,10,12],
      [15,12,8],
      [8,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.339,-4.971],[6.755,-1.094]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.07,0.72],[5.15,7.53,0.58],[8.43,10.81,0.58],[11.71,14.09,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.73,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "spiegelgracht-12-amsterdam",
  name: "Spiegelgracht 12",
  description: "De gevel aan de waterzijde is circa 4,57 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00408/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
