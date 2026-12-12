// Olifantswerf 78 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180583",
  origin: [123232.68,487289.84],
  groundHeight: 44.059,
  groundSamplePoints: [[4.881,-4.774],[3.466,-6.25],[6.296,-3.298],[5.639,-5.5]],
  groundNapM: 1.069,
  parts: [
  {
    vertices: [
      [1.076,-6.781,-0.55],
      [-6.81,0.984,-0.55],
      [-6.677,1.12,-0.55],
      [-6.591,1.036,-0.55],
      [-0.981,6.724,-0.55],
      [6.737,-0.876,-0.55],
      [1.125,-6.561,-0.55],
      [1.209,-6.646,-0.55],
      [-6.591,1.036,14.302],
      [-6.677,1.12,14.301],
      [-0.981,6.724,14.299],
      [-6.81,0.984,14.301],
      [1.076,-6.781,14.313],
      [1.209,-6.646,14.313],
      [1.125,-6.561,14.313],
      [6.737,-0.876,14.31],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [1,3,0],
      [4,6,3],
      [6,0,3],
      [2,9,3],
      [8,3,9],
      [10,4,3],
      [3,8,10],
      [11,1,0],
      [0,12,11],
      [9,2,1],
      [1,11,9],
      [7,13,12],
      [12,0,7],
      [6,14,13],
      [13,7,6],
      [5,15,6],
      [14,6,15],
      [4,10,5],
      [15,5,10],
      [12,13,14],
      [9,11,8],
      [15,10,14],
      [11,12,8],
      [8,14,10],
      [14,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.076,-6.792],[6.737,-0.887]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.56,0.65],[6.57,8.25,0.65],[9.26,10.94,0.65],[11.95,13.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.27,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-78-amsterdam",
  name: "Olifantswerf 78",
  description: "De gevel aan de waterzijde is circa 8,18 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01825/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
