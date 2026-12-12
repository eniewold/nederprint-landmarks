// Reguliersgracht 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180233",
  origin: [121512.88,486355.34],
  groundHeight: 43.51,
  groundSamplePoints: [[8.633,0.339],[8.686,-0.448],[9.681,0.409],[9.628,1.196]],
  groundNapM: 0.52,
  parts: [
  {
    vertices: [
      [7.391,-1.314,-0.55],
      [-7.248,-1.793,-0.55],
      [-7.406,1.292,-0.55],
      [-2.226,1.509,-0.55],
      [7.18,1.836,-0.55],
      [-4.314,-1.696,-0.55],
      [-3.988,1.435,-0.55],
      [-4.314,-1.696,12.722],
      [-4.314,-1.696,7.112],
      [7.391,-1.314,12.729],
      [-7.406,1.292,7.175],
      [-7.248,-1.793,7.144],
      [7.18,1.836,12.777],
      [-2.226,1.509,12.771],
      [-3.988,1.435,7.139],
      [-3.988,1.435,12.77],
    ],
    faces: [
      [3,4,0],
      [5,1,2],
      [5,3,0],
      [6,5,2],
      [3,5,6],
      [8,5,0],
      [8,9,7],
      [9,8,0],
      [11,2,1],
      [2,11,10],
      [8,1,5],
      [1,8,11],
      [3,13,4],
      [12,4,13],
      [4,12,9],
      [9,0,4],
      [14,15,13],
      [3,6,14],
      [14,13,3],
      [7,14,8],
      [14,7,15],
      [2,10,14],
      [14,6,2],
      [12,13,9],
      [7,9,13],
      [15,7,13],
      [11,8,10],
      [14,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.392,-1.326],[7.181,1.823]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.43,0.72],[4.51,6.43,0.58],[7.33,9.24,0.58],[10.14,12.06,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.7,
    sill: true,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-22-amsterdam",
  name: "Reguliersgracht 22",
  description: "De gevel aan de waterzijde is circa 3,16 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01163/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
