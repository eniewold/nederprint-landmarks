// Nico Jessekade 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157401",
  origin: [128584.29,484861.88],
  groundHeight: 44.879,
  groundSamplePoints: [[-3.44,3.034],[-2.199,4.447],[-4.681,1.622],[-4.229,3.727]],
  groundNapM: 1.889,
  parts: [
  {
    vertices: [
      [-0.059,-4.96,-0.55],
      [-4.907,-0.68,-0.55],
      [0.056,4.97,-0.55],
      [4.915,0.696,-0.55],
      [1.109,4.045,-0.55],
      [1.784,-2.864,-0.55],
      [-2.131,0.347,12.01],
      [-2.131,0.347,9.174],
      [1.784,-2.864,9.224],
      [1.784,-2.864,12.058],
      [-0.059,-4.96,9.214],
      [0.056,4.97,9.177],
      [-4.907,-0.68,9.15],
      [1.109,4.045,9.191],
      [4.915,0.696,11.992],
      [1.109,4.045,11.942],
    ],
    faces: [
      [1,2,4],
      [4,3,5],
      [5,0,1],
      [1,4,5],
      [6,7,8],
      [8,9,6],
      [5,8,10],
      [10,0,5],
      [12,2,1],
      [2,12,11],
      [2,11,4],
      [13,4,11],
      [13,15,14],
      [3,4,13],
      [13,14,3],
      [12,1,0],
      [0,10,12],
      [3,14,8],
      [8,5,3],
      [9,8,14],
      [15,13,7],
      [7,6,15],
      [10,8,7],
      [13,11,7],
      [12,10,7],
      [12,7,11],
      [9,14,15],
      [15,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.056,4.969],[-4.907,-0.682]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.11,0.72],[3.97,5.69,0.65],[7.03,8.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.12,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "nico-jessekade-7-amsterdam",
  name: "Nico Jessekade 7",
  description: "De gevel aan de waterzijde is circa 7,52 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02035/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
