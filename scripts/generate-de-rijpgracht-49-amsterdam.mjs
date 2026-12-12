// De Rijpgracht 49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012133746",
  origin: [119106.36,487801.65],
  groundHeight: 43.492,
  groundSamplePoints: [[-1.424,6.446],[0.09,6.779],[-2.939,6.113],[-1.65,7.472]],
  groundNapM: 0.502,
  parts: [
  {
    vertices: [
      [4.158,-4.467,-0.55],
      [-1.898,-5.8,-0.55],
      [-4.164,4.454,-0.55],
      [1.893,5.785,-0.55],
      [2.743,1.939,-0.55],
      [3.159,0.052,-0.55],
      [-2.747,-1.959,-0.55],
      [-3.319,0.633,-0.55],
      [-3.631,2.042,-0.55],
      [2.431,3.35,-0.55],
      [2.431,3.35,17.001],
      [1.893,5.785,12.681],
      [-2.747,-1.959,12.205],
      [-1.898,-5.8,12.148],
      [-3.319,0.633,14.65],
      [-2.747,-1.959,14.562],
      [-4.164,4.454,12.704],
      [4.158,-4.467,12.158],
      [3.159,0.052,12.225],
      [3.159,0.052,14.605],
      [-3.631,2.042,16.981],
      [2.743,1.939,14.669],
    ],
    faces: [
      [6,0,1],
      [5,6,7],
      [3,8,2],
      [8,3,9],
      [7,4,5],
      [0,6,5],
      [8,9,7],
      [4,7,9],
      [3,11,9],
      [10,9,11],
      [13,6,1],
      [6,13,12],
      [12,7,6],
      [12,15,14],
      [7,12,14],
      [2,16,11],
      [11,3,2],
      [13,1,0],
      [0,17,13],
      [15,12,18],
      [18,19,15],
      [5,18,17],
      [17,0,5],
      [14,8,7],
      [8,14,20],
      [16,2,8],
      [8,20,16],
      [9,10,21],
      [21,4,9],
      [4,21,18],
      [18,5,4],
      [19,18,21],
      [12,13,17],
      [17,18,12],
      [10,11,20],
      [16,20,11],
      [14,21,10],
      [10,20,14],
      [14,15,19],
      [19,21,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.894,5.793],[-4.163,4.462]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.56,0.65],[7.57,9.73,0.65],[10.74,12.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.55,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-49-amsterdam",
  name: "De Rijpgracht 49",
  description: "De gevel aan de waterzijde is circa 6,2 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00730/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
