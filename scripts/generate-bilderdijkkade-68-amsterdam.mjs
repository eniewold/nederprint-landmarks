// Bilderdijkkade 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161375",
  origin: [119787.96,486684.87],
  groundHeight: 44.527,
  groundSamplePoints: [[7.54,3.025],[7.924,2.101],[7.157,3.949],[8.51,3.427]],
  groundNapM: 1.537,
  parts: [
  {
    vertices: [
      [5.528,4.366,-0.55],
      [7.061,0.671,-0.55],
      [-4.115,-3.962,-0.55],
      [-4.824,-2.255,-0.55],
      [-7.134,-3.211,-0.55],
      [-7.958,-1.225,-0.55],
      [-4.753,-2.428,-0.55],
      [-4.849,0.063,-0.55],
      [7.061,0.671,15.262],
      [5.528,4.366,15.173],
      [-4.849,0.063,12.555],
      [-4.849,0.063,14.849],
      [-7.958,-1.225,12.459],
      [-7.134,-3.211,12.378],
      [-4.824,-2.255,12.449],
      [-4.115,-3.962,14.913],
      [-4.753,-2.428,12.442],
      [-4.753,-2.428,14.876],
    ],
    faces: [
      [7,1,2],
      [7,6,3],
      [3,4,5],
      [1,7,0],
      [3,5,7],
      [6,7,2],
      [0,9,1],
      [8,1,9],
      [10,11,9],
      [0,7,10],
      [10,9,0],
      [13,5,4],
      [5,13,12],
      [13,4,3],
      [3,14,13],
      [15,2,1],
      [1,8,15],
      [5,12,7],
      [10,7,12],
      [16,3,6],
      [3,16,14],
      [17,10,16],
      [10,17,11],
      [16,6,2],
      [16,15,17],
      [15,16,2],
      [12,13,14],
      [14,16,10],
      [10,12,14],
      [9,11,8],
      [15,8,11],
      [17,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.06,0.66],[5.527,4.355]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.79,4.43,0.72],[4.97,7.46,0.58],[8.36,10.84,0.58],[11.74,14.23,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.15,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-68-amsterdam",
  name: "Bilderdijkkade 68",
  description: "De gevel aan de waterzijde is circa 4,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241129_0829_Track35_Sphere_00049/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
