// Pand bij Profiltigracht (215011) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012215011",
  origin: [128532.53,485474.76],
  groundHeight: 43.95,
  groundSamplePoints: [[-4.017,-2.501],[1.932,4.234]],
  groundNapM: 0.96,
  parts: [
  {
    vertices: [
      [0.044,-4.174,-0.55],
      [-3.983,-0.638,-0.55],
      [-4.048,-0.712,-0.55],
      [-4.206,-0.574,-0.55],
      [-0.042,4.168,-0.55],
      [4.293,0.361,-0.55],
      [4.177,0.227,-0.55],
      [4.026,0.358,-0.55],
      [-3.983,-0.638,5.743],
      [4.177,0.227,5.735],
      [4.293,0.361,5.737],
      [4.026,0.358,5.737],
      [-4.048,-0.712,5.742],
      [-4.206,-0.574,5.744],
      [-0.042,4.168,5.788],
      [0.044,-4.174,5.695],
    ],
    faces: [
      [1,2,3],
      [7,5,6],
      [7,0,1],
      [1,3,4],
      [5,7,4],
      [7,1,4],
      [5,10,9],
      [9,6,5],
      [9,7,6],
      [7,9,11],
      [1,8,12],
      [12,2,1],
      [12,3,2],
      [3,12,13],
      [4,14,10],
      [10,5,4],
      [13,4,3],
      [4,13,14],
      [7,11,15],
      [15,0,7],
      [15,1,0],
      [1,15,8],
      [13,12,8],
      [9,10,11],
      [8,15,11],
      [14,13,8],
      [14,11,10],
      [14,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.043,4.171],[-4.207,-0.571]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.71,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-profiltigracht-215011-amsterdam",
  name: "Pand bij Profiltigracht (215011)",
  description: "De gevel aan de waterzijde is circa 6,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00107/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
