// De Rijpgracht 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012071754",
  origin: [119088.18,487797.65],
  groundHeight: 43.478,
  groundSamplePoints: [[-1.42,6.45],[-2.932,6.118],[0.092,6.782],[-1.646,7.476]],
  groundNapM: 0.488,
  parts: [
  {
    vertices: [
      [4.161,-4.464,-0.55],
      [-1.895,-5.795,-0.55],
      [-4.154,4.459,-0.55],
      [1.893,5.787,-0.55],
      [-3.318,0.668,-0.55],
      [-3.619,2.031,-0.55],
      [2.432,3.352,-0.55],
      [2.736,1.979,-0.55],
      [3.235,-0.275,-0.55],
      [-2.836,-1.521,-0.55],
      [-3.318,0.668,14.672],
      [-2.836,-1.521,12.221],
      [-2.836,-1.521,14.601],
      [2.736,1.979,14.663],
      [2.432,3.352,17.011],
      [1.893,5.787,12.745],
      [-1.895,-5.795,12.165],
      [-4.154,4.459,12.753],
      [4.161,-4.464,12.152],
      [3.235,-0.275,12.207],
      [3.235,-0.275,14.59],
      [-3.619,2.031,17.004],
    ],
    faces: [
      [3,5,2],
      [5,3,6],
      [9,8,1],
      [8,0,1],
      [5,6,4],
      [8,9,7],
      [7,4,6],
      [4,7,9],
      [11,4,9],
      [11,12,10],
      [4,11,10],
      [6,14,13],
      [13,7,6],
      [3,15,6],
      [14,6,15],
      [16,9,1],
      [9,16,11],
      [2,17,15],
      [15,3,2],
      [18,1,0],
      [1,18,16],
      [8,19,18],
      [18,0,8],
      [20,11,19],
      [11,20,12],
      [7,13,19],
      [19,8,7],
      [20,19,13],
      [17,2,5],
      [5,21,17],
      [10,5,4],
      [5,10,21],
      [16,18,19],
      [19,11,16],
      [10,12,13],
      [20,13,12],
      [14,15,21],
      [17,21,15],
      [14,10,13],
      [10,14,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.893,5.796],[-4.154,4.467]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.58,0.65],[7.59,9.77,0.65],[10.78,12.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.6,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-55-amsterdam",
  name: "De Rijpgracht 55",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00727/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
