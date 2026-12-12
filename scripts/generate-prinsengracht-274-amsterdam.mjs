// Prinsengracht 274 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173902",
  origin: [120621.38,487138.91],
  groundHeight: 43.396,
  groundSamplePoints: [[6.909,2.248],[7.015,3.857],[6.802,0.639],[7.956,2.179]],
  groundNapM: 0.406,
  parts: [
  {
    vertices: [
      [-6.559,0.39,-0.55],
      [5.775,5.569,-0.55],
      [5.35,-0.865,-0.55],
      [-4.128,-5.394,-0.55],
      [-5.434,-2.285,-0.55],
      [5.578,2.582,-0.55],
      [5.775,5.569,15.831],
      [-6.559,0.39,15.526],
      [-4.128,-5.394,15.041],
      [5.35,-0.865,15.436],
      [1.208,2.264,19.269],
      [1.208,2.264,17.651],
      [-3.461,0.362,17.454],
      [-3.461,0.362,19.25],
      [5.578,2.582,19.873],
      [-5.434,-2.285,19.938],
      [1.523,0.79,19.897],
      [1.523,0.79,19.26],
      [-2.256,-0.88,19.243],
      [-2.256,-0.88,19.919],
      [1.434,1.207,19.262],
      [-2.585,-0.541,19.245],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [5,4,0],
      [0,7,1],
      [6,1,7],
      [8,3,2],
      [2,9,8],
      [12,13,11],
      [10,11,13],
      [1,6,5],
      [14,5,6],
      [5,14,9],
      [9,2,5],
      [7,0,4],
      [4,15,7],
      [8,4,3],
      [4,8,15],
      [18,19,16],
      [16,17,18],
      [17,16,20],
      [10,20,11],
      [18,21,19],
      [13,12,21],
      [7,15,12],
      [16,14,20],
      [19,21,15],
      [20,14,11],
      [12,15,21],
      [6,11,14],
      [7,12,11],
      [11,6,7],
      [19,15,8],
      [16,9,14],
      [8,16,19],
      [16,8,9],
      [20,10,21],
      [18,17,20],
      [13,21,10],
      [21,18,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.349,-0.881],[5.774,5.555]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.41,0.65],[7.42,9.53,0.65],[10.54,12.65,0.65],[13.66,15.76,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 16.4,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-274-amsterdam",
  name: "Prinsengracht 274",
  description: "De gevel aan de waterzijde is circa 6,45 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03362/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
