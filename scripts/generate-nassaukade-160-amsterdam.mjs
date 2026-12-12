// Nassaukade 160 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160733",
  origin: [120055.03,487148.12],
  groundHeight: 43.517,
  groundSamplePoints: [[10.031,2.641],[9.639,4.135],[10.424,1.147],[11.047,2.908]],
  groundNapM: 0.527,
  parts: [
  {
    vertices: [
      [-7.928,-5.291,-0.55],
      [-9.501,0.701,-0.55],
      [7.942,5.284,-0.55],
      [9.511,-0.693,-0.55],
      [-5.656,-4.693,-0.55],
      [-6.082,1.599,-0.55],
      [-8.056,-4.802,-0.55],
      [-6.082,1.599,14.568],
      [-6.082,1.599,4.446],
      [-5.691,-4.172,3.71],
      [-5.691,-4.172,4.187],
      [-5.691,-4.172,14.58],
      [-9.501,0.701,1.299],
      [7.942,5.284,14.291],
      [9.511,-0.693,14.281],
      [-7.928,-5.291,4.229],
      [-5.656,-4.693,4.201],
      [-8.056,-4.802,4.216],
      [-8.056,-4.802,1.327],
      [-5.656,-4.693,14.581],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [6,4,0],
      [4,6,5],
      [4,5,3],
      [10,8,9],
      [8,11,7],
      [11,8,10],
      [1,12,5],
      [8,5,12],
      [8,7,13],
      [2,5,8],
      [8,13,2],
      [2,13,14],
      [14,3,2],
      [16,0,4],
      [0,16,15],
      [18,6,0],
      [18,15,17],
      [15,18,0],
      [11,10,16],
      [16,19,11],
      [18,17,9],
      [10,9,17],
      [12,1,6],
      [6,18,12],
      [16,4,3],
      [16,14,19],
      [14,16,3],
      [15,16,17],
      [10,17,16],
      [9,8,12],
      [12,18,9],
      [13,7,14],
      [19,14,11],
      [11,14,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.51,-0.69],[7.941,5.286]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.57,3.43,0.72],[4.44,6.78,0.65],[7.83,10.17,0.65],[11.0,13.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.25,
    sill: false,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-160-amsterdam",
  name: "Nassaukade 160",
  description: "De gevel aan de waterzijde is circa 6,18 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00560/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
