// Louvrelaan 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012117466",
  origin: [117056.04,486855.35],
  groundHeight: 42.357,
  groundSamplePoints: [[-0.087,6.286],[-1.454,6.27],[1.28,6.301],[-0.099,7.336]],
  groundNapM: -0.633,
  parts: [
  {
    vertices: [
      [2.662,4.952,-0.55],
      [2.798,-4.91,-0.55],
      [-2.671,-4.971,-0.55],
      [-2.805,4.891,-0.55],
      [-2.695,-3.255,-0.55],
      [-2.788,3.569,-0.55],
      [2.686,3.242,-0.55],
      [2.768,-2.79,-0.55],
      [2.798,-4.91,8.34],
      [2.768,-2.79,8.369],
      [2.686,3.242,8.453],
      [2.662,4.952,8.477],
      [2.768,-2.79,8.588],
      [2.686,3.242,8.782],
      [-2.671,-4.971,8.319],
      [-2.805,4.891,8.456],
      [-2.695,-3.255,8.343],
      [-2.788,3.569,8.438],
      [-2.695,-3.255,8.61],
      [-2.788,3.569,8.792],
    ],
    faces: [
      [0,5,3],
      [5,0,6],
      [4,1,2],
      [5,6,4],
      [4,6,7],
      [1,4,7],
      [7,9,8],
      [8,1,7],
      [0,11,10],
      [10,6,0],
      [10,13,12],
      [7,6,9],
      [10,12,9],
      [10,9,6],
      [14,2,1],
      [1,8,14],
      [3,15,0],
      [11,0,15],
      [14,4,2],
      [4,14,16],
      [17,3,5],
      [3,17,15],
      [18,16,9],
      [9,12,18],
      [16,5,4],
      [17,18,19],
      [5,16,17],
      [18,17,16],
      [17,19,10],
      [13,10,19],
      [14,8,16],
      [9,16,8],
      [11,15,17],
      [17,10,11],
      [18,12,13],
      [13,19,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.662,4.967],[-2.806,4.905]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72],[3.78,5.27,0.65],[6.28,7.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.42,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-50-amsterdam",
  name: "Louvrelaan 50",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00793/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
