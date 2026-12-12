// Brouwersgracht 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179574",
  origin: [121290.27,488066.71],
  groundHeight: 44.189,
  groundSamplePoints: [[-2.481,-5.499],[-3.877,-4.971],[-1.084,-6.026],[-2.852,-6.481]],
  groundNapM: 1.199,
  parts: [
  {
    vertices: [
      [-1.649,5.26,-0.55],
      [5.356,2.58,-0.55],
      [0.791,-5.296,-0.55],
      [-4.795,-3.186,-0.55],
      [1.063,-4.826,-0.55],
      [-4.474,-2.322,-0.55],
      [1.961,3.879,-0.55],
      [1.063,-4.826,10.561],
      [5.356,2.58,10.616],
      [-4.474,-2.322,10.514],
      [-4.474,-2.322,11.428],
      [-3.592,-2.672,11.419],
      [-4.795,-3.186,10.418],
      [0.791,-5.296,10.469],
      [1.961,3.879,14.185],
      [-1.649,5.26,10.498],
      [1.063,-4.826,11.057],
      [0.613,-4.695,11.013],
      [-0.664,-1.597,13.674],
    ],
    faces: [
      [5,2,3],
      [6,5,0],
      [4,6,1],
      [2,5,4],
      [6,4,5],
      [1,8,7],
      [7,4,1],
      [10,11,9],
      [12,5,3],
      [9,12,10],
      [5,12,9],
      [12,3,2],
      [2,13,12],
      [0,15,6],
      [14,6,15],
      [15,0,5],
      [5,9,15],
      [6,14,8],
      [8,1,6],
      [7,17,16],
      [7,16,13],
      [2,4,13],
      [7,13,4],
      [9,11,18],
      [14,15,18],
      [9,18,15],
      [14,18,8],
      [7,8,18],
      [17,7,18],
      [13,16,17],
      [17,18,11],
      [11,10,12],
      [11,13,17],
      [13,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.797,-3.181],[0.789,-5.29]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.59,4.07,0.72],[4.8,6.98,0.58],[7.88,10.05,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.97,
    sill: true,
    ledge: 4.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-58-amsterdam",
  name: "Brouwersgracht 58",
  description: "De gevel aan de waterzijde is circa 5,97 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01263/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
