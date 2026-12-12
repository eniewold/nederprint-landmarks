// Singel 280 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177349",
  origin: [121006.82,487259.02],
  groundHeight: 44.124,
  groundSamplePoints: [[5.198,-0.6],[5.085,-1.727],[5.31,0.527],[6.243,-0.704]],
  groundNapM: 1.134,
  parts: [
  {
    vertices: [
      [3.629,-2.705,-0.55],
      [-4.112,-1.789,-0.55],
      [-3.571,2.771,-0.55],
      [4.08,1.804,-0.55],
      [-3.802,0.826,-0.55],
      [2.918,1.95,-0.55],
      [2.743,-2.6,-0.55],
      [2.918,1.95,13.855],
      [-3.571,2.771,13.739],
      [4.08,1.804,15.863],
      [2.918,1.95,15.882],
      [2.844,0.04,16.715],
      [2.844,0.04,15.828],
      [2.867,0.621,15.844],
      [3.629,-2.705,15.738],
      [-3.802,0.826,16.677],
      [-4.112,-1.789,12.813],
      [2.743,-2.6,12.851],
      [2.82,-0.578,15.81],
      [2.743,-2.6,15.753],
    ],
    faces: [
      [4,2,5],
      [6,3,0],
      [6,1,4],
      [3,6,5],
      [5,6,4],
      [2,8,5],
      [7,5,8],
      [7,10,9],
      [3,5,7],
      [7,9,3],
      [12,13,11],
      [10,7,13],
      [3,9,14],
      [14,0,3],
      [16,4,1],
      [4,16,15],
      [16,1,6],
      [6,17,16],
      [11,18,12],
      [17,19,18],
      [8,2,4],
      [4,15,8],
      [17,6,0],
      [17,14,19],
      [14,17,0],
      [18,11,15],
      [18,16,17],
      [16,18,15],
      [13,7,8],
      [15,11,13],
      [13,8,15],
      [13,12,9],
      [9,10,13],
      [19,14,18],
      [18,9,12],
      [14,9,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.629,-2.72],[4.08,1.789]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.61,3.51,0.72],[4.73,6.71,0.58],[7.4,9.38,0.58],[9.97,11.94,0.58],[12.84,14.81,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.73,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-280-amsterdam",
  name: "Singel 280",
  description: "De gevel aan de waterzijde is circa 4,53 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01459/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
