// Kloveniersburgwal 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571675",
  origin: [121770.11,487132.53],
  groundHeight: 44.003,
  groundSamplePoints: [[-5.523,2.828],[-4.806,4.046],[-6.24,1.61],[-6.428,3.361]],
  groundNapM: 1.013,
  parts: [
  {
    vertices: [
      [-5.793,-0.292,-0.55],
      [-2.976,4.532,-0.55],
      [-2.926,4.578,-0.55],
      [5.61,0.424,-0.55],
      [3.183,-4.658,-0.55],
      [2.814,1.785,-0.55],
      [0.997,-3.594,-0.55],
      [-4.833,-0.759,-0.55],
      [-2.255,4.252,-0.55],
      [3.183,-4.658,10.08],
      [5.61,0.424,10.108],
      [-5.793,-0.292,11.616],
      [-4.833,-0.759,13.06],
      [-4.833,-0.759,13.633],
      [-2.976,4.532,11.58],
      [-2.926,4.578,11.618],
      [0.997,-3.594,10.081],
      [0.997,-3.594,13.096],
      [2.814,1.785,10.108],
      [2.814,1.785,13.059],
      [-3.202,2.632,13.038],
      [-2.255,4.252,13.027],
    ],
    faces: [
      [6,3,4],
      [1,7,0],
      [8,1,2],
      [7,5,6],
      [3,6,5],
      [8,7,1],
      [5,7,8],
      [3,10,9],
      [9,4,3],
      [11,0,7],
      [12,13,11],
      [11,7,12],
      [14,1,0],
      [0,11,14],
      [1,14,2],
      [15,2,14],
      [9,6,4],
      [6,9,16],
      [18,19,16],
      [17,16,19],
      [18,10,5],
      [3,5,10],
      [12,20,13],
      [16,7,6],
      [16,17,12],
      [7,16,12],
      [8,21,18],
      [18,5,8],
      [19,18,21],
      [2,15,8],
      [21,8,15],
      [16,9,10],
      [10,18,16],
      [12,17,20],
      [21,20,19],
      [19,20,17],
      [21,15,14],
      [20,11,13],
      [20,21,14],
      [11,20,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.926,4.579],[-5.793,-0.292]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.4,0.72],[4.48,6.36,0.58],[7.26,9.15,0.58],[10.05,11.94,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.58,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "kloveniersburgwal-33-amsterdam",
  name: "Kloveniersburgwal 33",
  description: "De gevel aan de waterzijde is circa 5,65 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03059/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
