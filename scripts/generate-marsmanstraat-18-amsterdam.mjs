// Marsmanstraat 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012134771",
  origin: [117039.41,487810.86],
  groundHeight: 43.509,
  groundSamplePoints: [[0.856,4.138],[-1.693,4.751],[3.406,3.525],[1.102,5.159]],
  groundNapM: 0.519,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 10 m².",
  parts: [
  {
    vertices: [
      [-3.54,-1.215,-0.55],
      [-2.241,3.449,-0.55],
      [-2.189,3.649,-0.55],
      [5.641,1.61,-0.55],
      [4.074,-4.305,-0.55],
      [-3.751,-2.246,-0.55],
      [-3.482,-1.23,-0.55],
      [1.72,2.632,-0.55],
      [0.147,-3.272,-0.55],
      [4.074,-4.305,4.754],
      [5.641,1.61,4.753],
      [-3.751,-2.246,4.768],
      [0.147,-3.272,7.001],
      [-3.482,-1.23,4.766],
      [1.72,2.632,6.994],
      [-2.189,3.649,4.757],
      [-2.241,3.449,4.758],
      [-3.54,-1.215,4.733],
    ],
    faces: [
      [7,3,4],
      [6,8,5],
      [6,0,1],
      [1,2,7],
      [8,7,4],
      [7,6,1],
      [8,6,7],
      [3,10,4],
      [9,4,10],
      [11,5,8],
      [8,12,11],
      [13,6,5],
      [5,11,13],
      [2,15,7],
      [14,7,15],
      [15,2,1],
      [1,16,15],
      [9,8,4],
      [8,9,12],
      [7,14,10],
      [10,3,7],
      [17,0,6],
      [6,13,17],
      [17,1,0],
      [1,17,16],
      [12,9,14],
      [10,14,9],
      [14,15,16],
      [11,12,13],
      [16,17,13],
      [12,14,13],
      [16,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.64,1.6],[-4.558,4.051]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.28,0.72],[3.37,4.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.11,
    sill: false,
    ledge: 2.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "marsmanstraat-18-amsterdam",
  name: "Marsmanstraat 18",
  description: "De gevel aan de waterzijde is circa 10,49 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00860/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
