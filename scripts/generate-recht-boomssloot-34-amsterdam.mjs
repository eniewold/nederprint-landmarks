// Recht Boomssloot 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182956",
  origin: [121996.23,487292.15],
  groundHeight: 44.749,
  groundSamplePoints: [[2.536,3.939],[1.881,4.509],[3.191,3.37],[3.224,4.732]],
  groundNapM: 1.759,
  parts: [
  {
    vertices: [
      [0.919,-4.572,-0.55],
      [-3.683,-0.238,-0.55],
      [0.34,4.059,-0.55],
      [2.959,1.781,-0.55],
      [2.045,2.577,-0.55],
      [-0.115,-3.598,-0.55],
      [2.959,1.781,12.356],
      [2.045,2.577,14.252],
      [0.34,4.059,14.292],
      [-3.683,-0.238,14.552],
      [0.919,-4.572,12.29],
      [-0.115,-3.598,14.473],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,7],
      [7,4,2],
      [3,6,10],
      [10,0,3],
      [10,5,0],
      [5,10,11],
      [11,1,5],
      [1,11,9],
      [6,7,11],
      [11,10,6],
      [7,8,9],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.96,1.782],[0.34,4.059]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.3,0.72],[4.49,6.76,0.65],[7.77,10.03,0.65],[11.04,13.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.95,
    sill: false,
    ledge: 3.82,
  },
  {
    line: [[0.92,-4.571],[2.96,1.782]],
    margin: 0.53,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.11,0.65],[4.3,6.36,0.65],[7.37,9.44,0.65],[10.45,12.52,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-34-amsterdam",
  name: "Recht Boomssloot 34",
  description: "De gevel aan de waterzijde is circa 3,47 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1041_Track25_Sphere_00036/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
