// Leidsegracht 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173792",
  origin: [120607.84,486597.31],
  groundHeight: 44.451,
  groundSamplePoints: [[2.003,-4.042],[-0.797,-5.56],[4.803,-2.525],[2.503,-4.966]],
  groundNapM: 1.461,
  parts: [
  {
    vertices: [
      [-4.239,-5.904,-0.55],
      [-7.315,-0.467,-0.55],
      [4.655,6.039,-0.55],
      [6.959,0.165,-0.55],
      [5.294,4.408,-0.55],
      [-6.471,-1.959,-0.55],
      [5.294,4.408,12.735],
      [4.655,6.039,11.783],
      [6.959,0.165,16.232],
      [5.294,4.408,16.269],
      [-7.315,-0.467,11.977],
      [-6.471,-1.959,12.912],
      [-6.471,-1.959,16.389],
      [-4.239,-5.904,16.346],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [6,9,8],
      [3,4,6],
      [6,8,3],
      [10,1,5],
      [5,11,10],
      [11,12,9],
      [9,6,11],
      [8,0,3],
      [0,8,13],
      [1,10,7],
      [7,2,1],
      [11,5,0],
      [11,13,12],
      [13,11,0],
      [11,6,10],
      [7,10,6],
      [8,9,12],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.24,-5.89],[6.959,0.179]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.54,0.72],[4.62,6.69,0.58],[7.59,9.65,0.58],[10.55,12.61,0.58],[13.51,15.58,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.22,
    sill: false,
    ledge: 4.06,
  },
  {
    line: [[6.959,0.179],[4.654,6.053]],
    margin: 0.5,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.31,0.58],[4.39,6.22,0.58],[7.12,8.95,0.58],[9.85,11.68,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-70-amsterdam",
  name: "Leidsegracht 70",
  description: "De gevel aan de waterzijde is circa 12,74 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track06_Sphere_00744/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
