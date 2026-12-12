// Majanggracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096725",
  origin: [123875.33,487922.04],
  groundHeight: 43.379,
  groundSamplePoints: [[-6.678,1.955],[-6.364,3.03],[-6.993,0.879],[-7.686,2.249]],
  groundNapM: 0.389,
  parts: [
  {
    vertices: [
      [-5.241,2.04,-0.55],
      [-3.69,3.402,-0.55],
      [6.012,0.564,-0.55],
      [4.756,-3.736,-0.55],
      [-6.01,-0.59,-0.55],
      [1.852,1.781,-0.55],
      [-0.166,-2.298,-0.55],
      [-0.166,-2.298,15.898],
      [-0.166,-2.298,13.052],
      [4.756,-3.736,15.971],
      [-6.01,-0.59,13.137],
      [1.852,1.781,15.948],
      [1.852,1.781,13.002],
      [6.012,0.564,16.01],
      [-3.69,3.402,13.083],
      [-5.241,2.04,13.114],
    ],
    faces: [
      [5,2,3],
      [0,6,4],
      [6,0,1],
      [6,5,3],
      [5,6,1],
      [8,6,3],
      [8,9,7],
      [9,8,3],
      [8,4,6],
      [4,8,10],
      [7,12,8],
      [12,7,11],
      [2,13,9],
      [9,3,2],
      [12,11,13],
      [2,5,12],
      [12,13,2],
      [1,14,12],
      [12,5,1],
      [15,0,4],
      [4,10,15],
      [0,15,14],
      [14,1,0],
      [7,9,11],
      [13,11,9],
      [8,12,14],
      [15,10,8],
      [8,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.754,3.727],[-6.011,-0.575]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.72],[4.28,6.32,0.65],[7.33,9.38,0.65],[10.39,12.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.08,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-13-amsterdam",
  name: "Majanggracht 13",
  description: "De gevel aan de waterzijde is circa 4,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02873/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
