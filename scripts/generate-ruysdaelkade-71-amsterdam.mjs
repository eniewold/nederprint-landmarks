// Ruysdaelkade 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160742",
  origin: [120927.38,485582.78],
  groundHeight: 43.446,
  groundSamplePoints: [[-5.301,0.395],[-5.187,2.251],[-5.415,-1.461],[-6.349,0.459]],
  groundNapM: 0.456,
  courts: 0,
  parts: [
  {
    vertices: [
      [3.672,-4.174,-0.55],
      [-4.182,-3.417,-0.55],
      [-3.727,4.008,-0.55],
      [4.143,3.527,-0.55],
      [3.956,0.476,-0.55],
      [-4.126,-2.513,-0.55],
      [1.526,3.687,-0.55],
      [4.143,3.527,17.486],
      [1.526,3.687,18.285],
      [3.956,0.476,17.643],
      [-4.126,-2.513,16.151],
      [-4.182,-3.417,15.495],
      [-3.727,4.008,16.489],
      [3.672,-4.174,15.641],
      [3.956,0.476,19.022],
      [1.912,-0.28,18.296],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [6,8,7],
      [7,3,6],
      [3,7,4],
      [9,4,7],
      [11,5,1],
      [5,11,10],
      [10,2,5],
      [2,10,12],
      [11,1,0],
      [0,13,11],
      [2,12,6],
      [8,6,12],
      [9,15,14],
      [9,14,13],
      [0,4,13],
      [9,13,4],
      [7,8,9],
      [15,9,8],
      [8,12,15],
      [10,15,12],
      [13,14,15],
      [10,11,15],
      [13,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.726,4.025],[-4.181,-3.4]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.56,0.72],[4.64,6.72,0.58],[7.62,9.7,0.58],[10.6,12.68,0.58],[13.58,15.66,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.3,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-71-amsterdam",
  name: "Ruysdaelkade 71",
  description: "De gevel aan de waterzijde is circa 7,44 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-04_05-35-54_03556/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
