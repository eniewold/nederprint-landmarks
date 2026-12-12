// Brantasgracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107068",
  origin: [123529.2,488021.41],
  groundHeight: 43.684,
  groundSamplePoints: [[6.088,-1.788],[5.776,-2.846],[6.399,-0.729],[7.095,-2.084]],
  groundNapM: 0.694,
  parts: [
  {
    vertices: [
      [-4.999,0.021,-0.55],
      [-3.85,3.437,-0.55],
      [5.418,0.716,-0.55],
      [4.173,-3.517,-0.55],
      [-5.41,-0.705,-0.55],
      [-5.175,0.093,-0.55],
      [0.382,2.195,-0.55],
      [4.181,1.08,-0.55],
      [2.908,-3.146,-0.55],
      [-0.966,-2.009,-0.55],
      [4.173,-3.517,12.419],
      [5.418,0.716,12.487],
      [4.181,1.08,14.493],
      [0.382,2.195,16.038],
      [0.382,2.195,13.161],
      [-0.966,-2.009,13.167],
      [-0.966,-2.009,16.045],
      [-5.175,0.093,13.128],
      [-5.41,-0.705,13.129],
      [-4.999,0.021,13.13],
      [2.908,-3.146,14.47],
      [-3.85,3.437,13.125],
    ],
    faces: [
      [0,1,6],
      [3,7,2],
      [7,3,8],
      [0,4,5],
      [8,6,7],
      [6,8,9],
      [4,0,9],
      [6,9,0],
      [2,11,10],
      [10,3,2],
      [7,12,11],
      [11,2,7],
      [13,14,15],
      [15,16,13],
      [17,5,4],
      [4,18,17],
      [5,17,0],
      [19,0,17],
      [10,8,3],
      [8,10,20],
      [15,9,8],
      [15,20,16],
      [20,15,8],
      [18,4,9],
      [9,15,18],
      [14,13,12],
      [7,6,14],
      [14,12,7],
      [1,21,6],
      [14,6,21],
      [21,1,0],
      [0,19,21],
      [11,12,20],
      [20,10,11],
      [16,20,13],
      [12,13,20],
      [15,14,19],
      [17,18,19],
      [21,19,14],
      [15,19,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.17,-3.524],[5.415,0.71]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.39,0.65],[7.4,9.49,0.65],[10.5,12.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.22,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-10-amsterdam",
  name: "Brantasgracht 10",
  description: "De gevel aan de waterzijde is circa 4,41 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02569/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
