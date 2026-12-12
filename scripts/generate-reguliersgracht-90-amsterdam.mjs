// Reguliersgracht 90 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180117",
  origin: [121524.82,486112.34],
  groundHeight: 44.077,
  groundSamplePoints: [[5.872,-1.22],[6.869,0.108],[6.921,-1.177],[6.816,1.393]],
  groundNapM: 1.087,
  parts: [
  {
    vertices: [
      [4.365,2.593,-0.55],
      [4.576,-2.547,-0.55],
      [-3.12,-2.674,-0.55],
      [-3.01,-1.526,-0.55],
      [-5.324,-0.625,-0.55],
      [-4.575,2.639,-0.55],
      [-3.123,2.306,-0.55],
      [-5.286,-0.463,-0.55],
      [-2.937,2.313,-0.55],
      [-3.123,2.306,6.674],
      [-4.575,2.639,6.51],
      [-2.937,2.313,6.689],
      [-5.324,-0.625,13.07],
      [-3.01,-1.526,13.086],
      [-5.286,-0.463,6.804],
      [-3.12,-2.674,13.164],
      [4.576,-2.547,13.011],
      [4.365,2.593,12.675],
      [-3.181,-0.516,13.023],
      [-3.181,-0.516,6.993],
      [-5.286,-0.463,13.059],
      [-2.937,2.313,12.831],
    ],
    faces: [
      [3,4,7],
      [7,5,6],
      [3,0,1],
      [1,2,3],
      [3,7,6],
      [0,3,8],
      [8,3,6],
      [5,10,6],
      [9,6,10],
      [6,9,8],
      [11,8,9],
      [12,4,3],
      [3,13,12],
      [10,5,7],
      [7,14,10],
      [13,3,2],
      [2,15,13],
      [16,2,1],
      [2,16,15],
      [0,17,1],
      [16,1,17],
      [14,20,19],
      [18,19,20],
      [14,7,4],
      [14,12,20],
      [12,14,4],
      [21,11,19],
      [19,18,21],
      [11,21,17],
      [0,8,11],
      [11,17,0],
      [10,14,9],
      [19,11,9],
      [19,9,14],
      [15,16,13],
      [20,12,18],
      [17,21,18],
      [13,16,18],
      [13,18,12],
      [17,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.576,-2.56],[4.366,2.58]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.52,6.44,0.58],[7.34,9.26,0.58],[10.16,12.07,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.71,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-90-amsterdam",
  name: "Reguliersgracht 90",
  description: "De gevel aan de waterzijde is circa 5,14 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01994/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
