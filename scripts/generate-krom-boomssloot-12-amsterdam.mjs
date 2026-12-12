// Krom Boomssloot 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182967",
  origin: [121985.34,487256.65],
  groundHeight: 44.792,
  groundSamplePoints: [[3.29,-1.942],[2.921,-3.163],[3.659,-0.72],[4.295,-2.245]],
  groundNapM: 1.802,
  parts: [
  {
    vertices: [
      [1.26,-3.995,-0.55],
      [-3.367,0.163,-0.55],
      [-0.338,3.525,-0.55],
      [2.735,0.891,-0.55],
      [-1.679,2.036,-0.55],
      [1.533,1.921,-0.55],
      [2.735,0.891,14.965],
      [1.533,1.921,14.947],
      [-0.493,0.544,17.389],
      [-0.493,0.544,14.912],
      [1.533,1.921,17.429],
      [-0.338,3.525,17.486],
      [1.26,-3.995,14.932],
      [-1.679,2.036,14.895],
      [-3.367,0.163,14.864],
      [-1.679,2.036,17.441],
    ],
    faces: [
      [4,2,5],
      [5,3,0],
      [0,1,4],
      [4,5,0],
      [5,7,3],
      [6,3,7],
      [8,9,7],
      [7,10,8],
      [2,11,7],
      [7,5,2],
      [10,7,11],
      [3,6,12],
      [12,0,3],
      [14,4,1],
      [4,14,13],
      [14,1,0],
      [0,12,14],
      [8,13,9],
      [13,8,15],
      [13,2,4],
      [13,15,11],
      [2,13,11],
      [6,7,9],
      [14,12,9],
      [9,13,14],
      [6,9,12],
      [8,10,11],
      [11,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.26,-3.995],[2.735,0.892]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.81,0.65],[6.82,8.62,0.65],[9.63,11.44,0.65],[12.45,14.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.89,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "krom-boomssloot-12-amsterdam",
  name: "Krom Boomssloot 12",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00924/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
