// Brouwersgracht 264 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173293",
  origin: [120810.86,488438.93],
  groundHeight: 44.064,
  groundSamplePoints: [[-4.261,-4.638],[-3.214,-5.626],[-5.309,-3.651],[-4.982,-5.402]],
  groundNapM: 1.074,
  parts: [
  {
    vertices: [
      [-5.312,-1.79,-0.55],
      [-5.064,-1.513,-0.55],
      [-5.179,-1.406,-0.55],
      [1.293,5.592,-0.55],
      [5.421,1.773,-0.55],
      [-1.24,-5.628,-0.55],
      [3.603,3.456,-0.55],
      [-3.166,-3.81,-0.55],
      [-1.24,-5.628,8.71],
      [5.421,1.773,8.935],
      [3.603,3.456,11.67],
      [1.293,5.592,8.583],
      [-5.179,-1.406,8.582],
      [-3.166,-3.81,11.634],
      [-5.312,-1.79,8.741],
      [-5.064,-1.513,8.735],
    ],
    faces: [
      [1,2,3],
      [7,6,4],
      [4,5,7],
      [7,0,1],
      [6,1,3],
      [6,7,1],
      [4,9,8],
      [8,5,4],
      [3,11,6],
      [10,6,11],
      [12,3,2],
      [3,12,11],
      [8,7,5],
      [7,8,13],
      [14,0,7],
      [7,13,14],
      [6,10,9],
      [9,4,6],
      [12,2,1],
      [1,15,12],
      [15,1,0],
      [0,14,15],
      [8,9,13],
      [10,13,9],
      [11,12,15],
      [13,10,15],
      [15,14,13],
      [11,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.431,-1.681],[-1.24,-5.631]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.56,0.72],[4.08,5.75,0.58],[6.65,8.32,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.24,
    sill: true,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-264-amsterdam",
  name: "Brouwersgracht 264",
  description: "De gevel aan de waterzijde is circa 5,76 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00351/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
