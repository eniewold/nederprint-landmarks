// Witte Klok 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135176",
  origin: [115164.28,485988.91],
  groundHeight: 42.219,
  groundSamplePoints: [[1.43,-4.476],[2.959,-3.984],[-0.099,-4.967],[1.751,-5.476]],
  groundNapM: -0.771,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.045,2.241,-0.55],
      [1.998,4.183,-0.55],
      [4.075,-2.201,-0.55],
      [-2.041,-4.167,-0.55],
      [-3.044,-0.96,-0.55],
      [3.031,1.005,-0.55],
      [-4.045,2.241,2.881],
      [-3.044,-0.96,5.163],
      [4.075,-2.201,2.909],
      [3.031,1.005,5.172],
      [1.998,4.183,2.898],
      [-2.041,-4.167,2.908],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,1],
      [10,1,6],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [11,3,2],
      [2,8,11],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.041,-4.173],[4.075,-2.208]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "witte-klok-17-amsterdam",
  name: "Witte Klok 17",
  description: "De gevel aan de waterzijde is circa 6,42 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000386/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
