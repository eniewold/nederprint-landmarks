// Moestuinlaan 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012127548",
  origin: [121908.41,491277.48],
  groundHeight: 44.572,
  groundSamplePoints: [[-3.135,2.464],[-4.25,1.051],[-2.021,3.877],[-3.96,3.115]],
  groundNapM: 1.582,
  parts: [
  {
    vertices: [
      [-0.176,-4.461,-0.55],
      [-4.305,-1.183,-0.55],
      [0.154,4.47,-0.55],
      [4.303,1.225,-0.55],
      [-0.176,-4.461,8.985],
      [4.303,1.225,9.002],
      [0.154,4.47,9.061],
      [-4.305,-1.183,9.044],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [7,2,1],
      [2,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.154,4.454],[-4.305,-1.198]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.67,0.65],[6.68,8.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.0,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-9-amsterdam",
  name: "Moestuinlaan 9",
  description: "De gevel aan de waterzijde is circa 7,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00357/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
