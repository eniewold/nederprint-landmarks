// Pand bij Zuidelijke Singel (570486) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012570486",
  origin: [121951.98,490874.55],
  groundHeight: 46.093,
  groundSamplePoints: [[-3.616,-4.67],[-7.196,-1.896],[-0.036,-7.443],[-4.259,-5.5]],
  groundNapM: 3.103,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.367,9.14,-0.55],
      [9.917,-1.928,-0.55],
      [9.88,-2.05,-0.55],
      [4.368,-9.156,-0.55],
      [4.122,-8.964,-0.55],
      [4.186,-8.887,-0.55],
      [-9.873,2.041,-0.55],
      [4.186,-8.887,6.581],
      [4.122,-8.964,6.581],
      [-9.873,2.041,6.573],
      [9.88,-2.05,6.585],
      [9.917,-1.928,6.585],
      [-4.367,9.14,6.577],
      [4.368,-9.156,6.581],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,0],
      [3,5,2],
      [5,0,2],
      [7,5,4],
      [4,8,7],
      [9,6,5],
      [5,7,9],
      [1,11,10],
      [10,2,1],
      [9,0,6],
      [0,9,12],
      [8,4,3],
      [3,13,8],
      [2,10,13],
      [13,3,2],
      [0,12,1],
      [11,1,12],
      [13,10,7],
      [7,8,13],
      [12,9,7],
      [11,12,10],
      [12,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.949,1.945],[4.371,-9.15]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.99,0.72],[4.18,5.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.53,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-570486-amsterdam",
  name: "Pand bij Zuidelijke Singel (570486)",
  description: "De gevel aan de waterzijde is circa 18,12 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00727/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
