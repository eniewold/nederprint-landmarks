// Pand bij Albardagracht (221531) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012221531",
  origin: [115208.7,488177.67],
  groundHeight: 41.922,
  groundSamplePoints: [[-3.779,6.255],[-4.828,6.232]],
  groundNapM: -1.068,
  parts: [
  {
    vertices: [
      [-2.562,12.638,-0.55],
      [2.034,12.718,-0.55],
      [2.539,-10.041,-0.55],
      [2.419,-10.043,-0.55],
      [2.476,-12.659,-0.55],
      [-2.014,-12.758,-0.55],
      [1.039,-12.691,-0.55],
      [-0.687,-12.729,-0.55],
      [2.034,12.718,4.427],
      [-2.562,12.638,4.432],
      [0.961,-9.718,4.467],
      [0.961,-9.718,2.765],
      [1.039,-12.691,2.917],
      [1.039,-12.691,4.472],
      [-0.687,-12.729,2.93],
      [2.539,-10.041,4.466],
      [-2.014,-12.758,4.475],
      [2.476,-12.659,4.471],
      [2.419,-10.043,4.466],
      [-0.687,-12.729,4.474],
      [-0.731,-9.725,4.469],
      [-0.731,-9.725,2.776],
    ],
    faces: [
      [3,6,7],
      [3,5,0],
      [3,1,2],
      [6,3,4],
      [1,3,0],
      [5,3,7],
      [0,9,8],
      [8,1,0],
      [10,11,12],
      [12,13,10],
      [12,7,6],
      [7,12,14],
      [1,8,2],
      [15,2,8],
      [9,0,5],
      [5,16,9],
      [3,18,4],
      [17,4,18],
      [18,3,2],
      [2,15,18],
      [14,5,7],
      [14,19,16],
      [5,14,16],
      [10,21,11],
      [21,10,20],
      [21,20,14],
      [19,14,20],
      [12,6,4],
      [12,17,13],
      [17,12,4],
      [12,11,14],
      [21,14,11],
      [16,19,20],
      [8,9,20],
      [18,15,10],
      [13,17,18],
      [16,20,9],
      [13,18,10],
      [8,20,10],
      [8,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.031,12.713],[-2.566,12.633]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.75,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.39,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-albardagracht-221531-amsterdam",
  name: "Pand bij Albardagracht (221531)",
  description: "De gevel aan de waterzijde is circa 4,6 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02153/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
