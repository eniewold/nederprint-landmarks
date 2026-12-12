// Hobbemakade 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012079089",
  origin: [120858.47,485605.28],
  groundHeight: 43.905,
  groundSamplePoints: [[7.43,-0.444],[7.553,1.648],[7.307,-2.537],[8.478,-0.506]],
  groundNapM: 0.915,
  parts: [
  {
    vertices: [
      [-5.805,4.552,-0.55],
      [6.328,3.804,-0.55],
      [5.835,-4.566,-0.55],
      [-6.332,-3.849,-0.55],
      [4.153,-4.467,-0.55],
      [-4.984,-3.928,-0.55],
      [-4.812,4.489,-0.55],
      [4.616,3.909,-0.55],
      [4.616,3.909,13.898],
      [-4.812,4.489,10.894],
      [-4.812,4.489,13.78],
      [6.328,3.804,11.209],
      [-4.698,-0.806,10.938],
      [-4.698,-0.806,13.794],
      [5.835,-4.566,11.271],
      [-5.805,4.552,10.839],
      [-6.332,-3.849,10.868],
      [4.153,-4.467,13.912],
      [-4.984,-3.928,10.943],
      [-4.984,-3.928,13.797],
    ],
    faces: [
      [6,3,0],
      [4,1,2],
      [7,5,6],
      [3,6,5],
      [1,4,7],
      [5,7,4],
      [9,10,8],
      [7,6,9],
      [9,8,7],
      [7,8,11],
      [11,1,7],
      [10,9,12],
      [12,13,10],
      [1,11,2],
      [14,2,11],
      [15,0,3],
      [3,16,15],
      [14,4,2],
      [4,14,17],
      [13,12,18],
      [18,19,13],
      [16,3,5],
      [5,18,16],
      [18,5,4],
      [18,17,19],
      [17,18,4],
      [0,15,6],
      [9,6,15],
      [14,11,17],
      [8,17,11],
      [8,10,13],
      [19,17,13],
      [8,13,17],
      [18,12,16],
      [15,16,12],
      [9,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.836,-4.55],[6.329,3.82]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,4.07,0.72],[5.15,7.85,0.65],[8.4,11.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.01,
    sill: false,
    ledge: 4.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-25-amsterdam",
  name: "Hobbemakade 25",
  description: "De gevel aan de waterzijde is circa 8,38 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01848/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
