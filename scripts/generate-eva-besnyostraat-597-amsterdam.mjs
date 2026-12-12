// Eva Besnyöstraat 597 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122854",
  origin: [129357.65,484635.78],
  groundHeight: 43.28,
  groundSamplePoints: [[-0.25,-5.177],[-0.944,-5.966]],
  groundNapM: 0.29,
  courts: 0,
  parts: [
  {
    vertices: [
      [6.596,-2.241,-0.55],
      [3.047,-6.278,-0.55],
      [-6.578,2.182,-0.55],
      [-3.663,5.487,-0.55],
      [-3.82,5.623,-0.55],
      [-3.158,6.38,-0.55],
      [-0.894,4.378,-0.55],
      [-3.562,-0.468,-0.55],
      [6.596,-2.241,11.84],
      [-0.894,4.378,8.668],
      [-0.894,4.378,11.597],
      [-3.562,-0.468,8.575],
      [-3.562,-0.468,11.449],
      [-3.82,5.623,8.915],
      [-3.663,5.487,8.898],
      [-3.158,6.38,8.915],
      [-6.578,2.182,8.902],
      [3.047,-6.278,11.664],
    ],
    faces: [
      [7,0,1],
      [7,2,3],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [9,10,8],
      [0,6,9],
      [9,8,0],
      [12,9,11],
      [9,12,10],
      [14,4,3],
      [4,14,13],
      [4,15,5],
      [15,4,13],
      [5,15,9],
      [9,6,5],
      [14,3,2],
      [2,16,14],
      [0,8,17],
      [17,1,0],
      [11,7,1],
      [11,17,12],
      [17,11,1],
      [11,2,7],
      [2,11,16],
      [8,10,12],
      [12,17,8],
      [15,13,14],
      [11,9,14],
      [14,16,11],
      [15,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.595,-2.241],[-3.159,6.379]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.71,0.72],[3.9,5.52,0.65],[6.53,8.14,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.78,
    sill: false,
    ledge: 3.23,
  },
  {
    line: [[3.047,-6.278],[6.595,-2.241]],
    margin: 0.43,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.73,0.65],[3.92,5.61,0.65],[6.62,8.31,0.65],[9.32,11.01,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-597-amsterdam",
  name: "Eva Besnyöstraat 597",
  description: "De gevel aan de waterzijde is circa 13,02 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02846/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
