// Reguliersgracht 126 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180069",
  origin: [121529.46,485935.27],
  groundHeight: 43.557,
  groundSamplePoints: [[7.343,-0.94],[7.305,0.992],[7.381,-2.872],[8.392,-0.919]],
  groundNapM: 0.567,
  parts: [
  {
    vertices: [
      [-6.518,-2.81,-0.55],
      [-5.27,5.035,-0.55],
      [5.917,2.912,-0.55],
      [6.069,-4.817,-0.55],
      [-4.201,-3.18,-0.55],
      [-2.916,4.589,-0.55],
      [5.937,1.866,-0.55],
      [-2.916,4.589,8.881],
      [-5.27,5.035,8.817],
      [-2.916,4.589,13.495],
      [-3.091,3.529,8.87],
      [-3.091,3.529,14.444],
      [-4.201,-3.18,14.43],
      [-4.201,-3.18,8.8],
      [6.069,-4.817,14.307],
      [-6.518,-2.81,8.736],
      [5.937,1.866,14.334],
      [5.917,2.912,13.431],
    ],
    faces: [
      [6,3,4],
      [5,0,1],
      [6,5,2],
      [5,6,4],
      [0,5,4],
      [1,8,5],
      [7,5,8],
      [9,7,10],
      [10,11,9],
      [13,4,3],
      [13,14,12],
      [14,13,3],
      [15,0,4],
      [4,13,15],
      [15,1,0],
      [1,15,8],
      [6,16,14],
      [14,3,6],
      [7,9,17],
      [2,5,7],
      [7,17,2],
      [12,10,13],
      [10,12,11],
      [2,17,6],
      [16,6,17],
      [8,15,10],
      [10,7,8],
      [13,10,15],
      [12,14,16],
      [16,11,12],
      [9,11,17],
      [16,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.069,-4.83],[5.917,2.898]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.25,3.65,0.72],[4.73,7.01,0.58],[7.91,10.18,0.58],[11.08,13.36,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.28,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-126-amsterdam",
  name: "Reguliersgracht 126",
  description: "De gevel aan de waterzijde is circa 7,73 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00776/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
