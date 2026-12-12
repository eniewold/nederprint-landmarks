// Wim Noordhoekkade 620 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246604",
  origin: [129493.18,484570.93],
  groundHeight: 45.653,
  groundSamplePoints: [[5.195,4.041],[3.656,6.666],[6.734,1.416],[6.101,4.572]],
  groundNapM: 2.663,
  parts: [
  {
    vertices: [
      [0.953,8.609,-0.55],
      [7.109,-1.891,-0.55],
      [-2.384,-7.461,-0.55],
      [-6.698,-0.091,-0.55],
      [-4.079,2.886,-0.55],
      [-1.916,-7.188,-0.55],
      [-1.916,-7.188,8.881],
      [-1.916,-7.188,3.105],
      [7.109,-1.891,8.935],
      [-2.384,-7.461,3.11],
      [-6.698,-0.091,3.096],
      [0.953,8.609,8.944],
      [-4.079,2.886,3.06],
      [-4.079,2.886,8.905],
      [0.391,-4.332,8.9],
      [0.391,-4.332,3.071],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,5,1],
      [7,8,6],
      [8,7,1],
      [7,2,5],
      [2,7,9],
      [10,3,2],
      [2,9,10],
      [0,11,8],
      [8,1,0],
      [12,0,4],
      [12,13,11],
      [0,12,11],
      [12,4,3],
      [3,10,12],
      [14,15,7],
      [7,6,14],
      [13,12,15],
      [15,14,13],
      [8,11,13],
      [14,6,8],
      [8,13,14],
      [9,7,10],
      [12,10,15],
      [7,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.108,-1.892],[0.953,8.608]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.75,0.72],[3.94,5.59,0.65],[6.6,8.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.9,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-620-amsterdam",
  name: "Wim Noordhoekkade 620",
  description: "De gevel aan de waterzijde is circa 12,17 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02527/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
