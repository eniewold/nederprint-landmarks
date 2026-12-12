// Zieseniskade 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172137",
  origin: [120843.06,486118.48],
  groundHeight: 43.315,
  groundSamplePoints: [[3.747,4.781],[2.665,5.612],[4.83,3.95],[4.386,5.614]],
  groundNapM: 0.325,
  parts: [
  {
    vertices: [
      [0.76,5.368,-0.55],
      [5.09,2.043,-0.55],
      [-1.089,-5.608,-0.55],
      [-4.259,-2.961,-0.55],
      [-3.412,-1.944,-0.55],
      [-4.55,-0.994,-0.55],
      [5.09,2.043,3.22],
      [0.76,5.368,3.195],
      [-4.55,-0.994,3.171],
      [-3.412,-1.944,3.178],
      [-4.259,-2.961,3.174],
      [-1.089,-5.608,3.193],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.09,2.048],[0.76,5.372]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.52,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zieseniskade-16-amsterdam",
  name: "Zieseniskade 16",
  description: "De gevel aan de waterzijde is circa 5,46 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01434/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
