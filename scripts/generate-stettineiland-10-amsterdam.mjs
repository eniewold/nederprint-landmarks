// Stettineiland 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252869",
  origin: [120341.03,489610.04],
  groundHeight: 44.1889,
  groundSamplePoints: [[-4.3187,7.0233],[-5.2385,6.2513],[-6.1582,5.4793]],
  groundNapM: 1.1989,
  sourceNote: "Het peil volgt de mediaan van drie PDOK-wegmonsters in dezelfde straat achter de huizenrij, circa 2,4 m uit de achtergevel. Zo blijven de absolute 3DBAG-nokhoogten behouden zonder invloed van het water of de oplopende zijstraat. De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-5.536,2.872,-0.55],
      [-1.856,5.959,-0.55],
      [5.537,-2.848,-0.55],
      [1.84,-5.943,-0.55],
      [-0.311,4.119,-0.55],
      [-3.998,1.035,-0.55],
      [-0.775,-2.818,-0.55],
      [2.915,0.274,-0.55],
      [-0.311,4.119,6.3261],
      [-1.856,5.959,6.7061],
      [2.915,0.274,13.3571],
      [-0.311,4.119,8.8971],
      [-5.536,2.872,7.0931],
      [-3.998,1.035,6.7161],
      [-0.775,-2.818,13.3361],
      [1.84,-5.943,9.6101],
      [5.537,-2.848,9.6291],
      [-3.998,1.035,8.8721],
    ],
    faces: [
      [5,0,1],
      [7,2,3],
      [4,6,5],
      [5,1,4],
      [6,7,3],
      [7,6,4],
      [1,9,8],
      [8,4,1],
      [8,11,10],
      [7,4,8],
      [8,10,7],
      [0,12,9],
      [9,1,0],
      [13,0,5],
      [0,13,12],
      [15,6,3],
      [6,15,14],
      [15,3,2],
      [2,16,15],
      [7,10,16],
      [16,2,7],
      [13,5,6],
      [13,14,17],
      [14,13,6],
      [13,17,11],
      [11,8,13],
      [15,16,10],
      [10,14,15],
      [9,12,13],
      [13,8,9],
      [14,10,11],
      [11,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.841,-5.945],[5.537,-2.852]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.14,0.72],[4.33,6.37,0.65],[7.38,9.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.06,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-10-amsterdam",
  name: "Stettineiland 10",
  description: "De gevel aan de waterzijde is circa 4,82 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_54_42_00110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
