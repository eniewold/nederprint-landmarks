// De Rijpgracht 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073277",
  origin: [119191.87,487820.43],
  groundHeight: 43.38,
  groundSamplePoints: [[-1.423,6.475],[0.087,6.807],[-2.933,6.143],[-1.648,7.5]],
  groundNapM: 0.39,
  parts: [
  {
    vertices: [
      [4.154,-4.503,-0.55],
      [-1.885,-5.831,-0.55],
      [-4.153,4.484,-0.55],
      [1.886,5.812,-0.55],
      [2.521,2.925,-0.55],
      [3.282,-0.535,-0.55],
      [-2.523,-2.932,-0.55],
      [-3.527,1.637,-0.55],
      [1.886,5.812,13.168],
      [-4.153,4.484,13.167],
      [-3.527,1.637,16.901],
      [-2.523,-2.932,12.394],
      [-1.885,-5.831,12.323],
      [2.521,2.925,16.955],
      [4.154,-4.503,12.277],
      [-2.523,-2.932,13.631],
      [3.282,-0.535,12.373],
      [3.282,-0.535,14.48],
    ],
    faces: [
      [7,3,4],
      [6,5,0],
      [0,1,6],
      [3,7,2],
      [7,5,6],
      [5,7,4],
      [2,9,3],
      [8,3,9],
      [9,2,7],
      [7,10,9],
      [12,6,1],
      [6,12,11],
      [3,8,4],
      [13,4,8],
      [14,1,0],
      [1,14,12],
      [11,7,6],
      [11,15,10],
      [7,11,10],
      [15,11,16],
      [16,17,15],
      [5,16,14],
      [14,0,5],
      [4,13,16],
      [16,5,4],
      [17,16,13],
      [9,10,8],
      [13,8,10],
      [11,12,14],
      [14,16,11],
      [10,15,17],
      [17,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.887,5.82],[-4.153,4.492]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.52,3.26,0.72],[4.18,6.4,0.65],[7.41,9.64,0.65],[10.65,12.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.8,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-29-amsterdam",
  name: "De Rijpgracht 29",
  description: "De gevel aan de waterzijde is circa 6,18 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00748/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
