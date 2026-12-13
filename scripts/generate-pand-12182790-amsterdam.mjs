// Pand 12182790 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182790",
  origin: [122029.93,487222.81],
  groundHeight: 44.135,
  groundSamplePoints: [[2.498,2.732],[1.568,3.579],[3.428,1.884],[3.206,3.508]],
  groundNapM: 1.145,
  parts: [
  {
    vertices: [
      [-0.272,3.429,-0.55],
      [3.448,0.039,-0.55],
      [0.183,-3.454,-0.55],
      [-3.176,-0.314,-0.55],
      [-2.794,0.093,-0.55],
      [-3.113,0.391,-0.55],
      [0.183,-3.454,3.264],
      [3.448,0.039,3.327],
      [-3.176,-0.314,3.271],
      [-2.794,0.093,3.278],
      [-3.113,0.391,3.279],
      [-0.272,3.429,3.333],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [1,7,6],
      [6,2,1],
      [6,3,2],
      [3,6,8],
      [8,4,3],
      [4,8,9],
      [9,5,4],
      [5,9,10],
      [10,0,5],
      [0,10,11],
      [0,11,7],
      [7,1,0],
      [8,6,9],
      [11,10,9],
      [7,9,6],
      [7,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.449,0.039],[-0.271,3.429]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.64,0.547]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182790-amsterdam",
  name: "Pand 12182790 (Amsterdam)",
  description: "Pand 12182790 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
