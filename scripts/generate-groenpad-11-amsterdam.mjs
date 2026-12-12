// Groenpad 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012085538",
  origin: [115244.51,486014.7],
  groundHeight: 42.249,
  groundSamplePoints: [[1.435,-4.473],[2.958,-3.985],[-0.089,-4.961],[1.755,-5.473]],
  groundNapM: -0.741,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.065,2.229,-0.55],
      [2.031,4.176,-0.55],
      [4.07,-2.204,-0.55],
      [-2.025,-4.157,-0.55],
      [-3.044,-0.966,-0.55],
      [3.049,0.989,-0.55],
      [-4.065,2.229,2.906],
      [-3.044,-0.966,5.183],
      [4.07,-2.204,2.964],
      [3.049,0.989,5.193],
      [2.031,4.176,2.92],
      [-2.025,-4.157,2.956],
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
    line: [[-2.024,-4.163],[4.07,-2.211]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.63,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenpad-11-amsterdam",
  name: "Groenpad 11",
  description: "De gevel aan de waterzijde is circa 6,4 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_08-44-18_00434/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
