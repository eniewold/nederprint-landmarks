// Nieuwe Achtergracht 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181094",
  origin: [122460.04,486240.72],
  groundHeight: 43.848,
  groundSamplePoints: [[2.063,-6.849],[3.401,-6.446],[0.725,-7.252],[2.366,-7.855]],
  groundNapM: 0.858,
  parts: [
  {
    vertices: [
      [4.346,-4.749,-0.55],
      [-1.006,-6.36,-0.55],
      [-4.361,4.752,-0.55],
      [0.992,6.369,-0.55],
      [-1.876,5.503,-0.55],
      [1.534,-5.595,-0.55],
      [-1.24,-5.584,-0.55],
      [0.992,6.369,15.877],
      [-1.876,5.503,17.725],
      [1.534,-5.595,14.682],
      [1.534,-5.595,17.807],
      [1.067,-4.073,17.796],
      [4.346,-4.749,15.995],
      [-4.361,4.752,16.144],
      [-1.006,-6.36,14.604],
      [-1.24,-5.584,16.189],
    ],
    faces: [
      [5,3,0],
      [5,1,6],
      [6,2,4],
      [3,5,4],
      [5,6,4],
      [4,8,7],
      [7,3,4],
      [9,10,11],
      [3,7,0],
      [12,0,7],
      [2,13,4],
      [8,4,13],
      [14,1,5],
      [5,9,14],
      [14,6,1],
      [6,14,15],
      [9,5,0],
      [9,12,10],
      [12,9,0],
      [13,2,6],
      [6,15,13],
      [15,14,9],
      [9,11,15],
      [7,8,11],
      [10,12,11],
      [7,11,12],
      [11,8,13],
      [13,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.002,-6.362],[4.35,-4.751]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.0,0.72],[5.19,7.88,0.65],[8.44,11.12,0.65],[12.02,14.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.63,
    sill: false,
    ledge: 4.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-95-amsterdam",
  name: "Nieuwe Achtergracht 95",
  description: "De gevel aan de waterzijde is circa 5,59 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02331/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
