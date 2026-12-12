// Bilderdijkkade 58 · pand 241869 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241869",
  origin: [119767.99,486729.32],
  groundHeight: 44.153,
  groundSamplePoints: [[8.754,3.63],[9.502,1.829],[8.007,5.431],[9.724,4.032]],
  groundNapM: 1.163,
  parts: [
  {
    vertices: [
      [-8.994,0.499,-0.55],
      [6.014,6.726,-0.55],
      [9.003,-0.479,-0.55],
      [-6.022,-6.711,-0.55],
      [-6.523,-5.497,-0.55],
      [-6.708,1.448,-0.55],
      [8.746,0.141,-0.55],
      [-6.708,1.448,6.269],
      [-8.994,0.499,6.313],
      [6.014,6.726,9.354],
      [-6.708,1.448,9.37],
      [-4.165,-4.627,6.183],
      [-4.165,-4.627,9.373],
      [-6.523,-5.497,18.179],
      [-6.523,-5.497,6.228],
      [-6.022,-6.711,18.179],
      [9.003,-0.479,22.303],
      [8.746,0.141,22.055],
      [8.746,0.141,9.356],
      [-4.165,-4.627,21.832],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [6,2,3],
      [6,4,5],
      [4,6,3],
      [0,8,7],
      [7,5,0],
      [7,10,9],
      [1,5,7],
      [7,9,1],
      [12,7,11],
      [7,12,10],
      [14,4,3],
      [14,15,13],
      [15,14,3],
      [15,3,2],
      [2,16,15],
      [12,19,18],
      [17,18,19],
      [18,17,16],
      [2,6,18],
      [18,16,2],
      [14,0,4],
      [0,14,8],
      [1,9,6],
      [18,6,9],
      [14,13,12],
      [12,11,14],
      [19,12,13],
      [7,8,14],
      [14,11,7],
      [10,12,9],
      [18,9,12],
      [16,17,19],
      [13,15,19],
      [16,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.002,-0.49],[6.013,6.715]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.89,0.72],[4.08,5.87,0.65],[6.88,8.68,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.32,
    sill: false,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-58-12241869-amsterdam",
  name: "Bilderdijkkade 58 · pand 241869",
  description: "De gevel aan de waterzijde is circa 7,8 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00743/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
