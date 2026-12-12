// Violette Corneliushof 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248116",
  origin: [128784.01,485375.26],
  groundHeight: 44.579,
  groundSamplePoints: [[-5.409,0.967],[1.761,-5.147]],
  groundNapM: 1.589,
  parts: [
  {
    vertices: [
      [1.162,6.371,-0.55],
      [5.896,2.221,-0.55],
      [5.431,1.68,-0.55],
      [5.734,1.414,-0.55],
      [-1.073,-6.328,-0.55],
      [-6.25,-2.03,-0.55],
      [0.916,6.094,-0.55],
      [1.087,5.953,-0.55],
      [1.078,6.277,-0.55],
      [-6.25,-2.03,8.975],
      [-1.073,-6.328,8.863],
      [5.734,1.414,8.986],
      [5.431,1.68,8.993],
      [5.896,2.221,9.002],
      [1.162,6.371,9.109],
      [0.916,6.094,9.104],
      [1.078,6.277,9.107],
      [1.087,5.953,9.1],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [7,5,6],
      [7,8,0],
      [5,2,4],
      [2,5,7],
      [1,7,0],
      [10,5,4],
      [5,10,9],
      [3,11,10],
      [10,4,3],
      [2,12,11],
      [11,3,2],
      [0,14,13],
      [13,1,0],
      [9,6,5],
      [6,9,15],
      [16,0,8],
      [0,16,14],
      [6,15,17],
      [17,7,6],
      [17,8,7],
      [8,17,16],
      [1,13,12],
      [12,2,1],
      [10,11,12],
      [15,9,17],
      [14,16,17],
      [12,13,17],
      [10,12,9],
      [14,17,13],
      [12,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.25,-2.026],[-1.072,-6.325]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.56,0.65],[6.57,8.21,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.85,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "violette-corneliushof-3-amsterdam",
  name: "Violette Corneliushof 3",
  description: "De gevel aan de waterzijde is circa 6,73 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000611/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
