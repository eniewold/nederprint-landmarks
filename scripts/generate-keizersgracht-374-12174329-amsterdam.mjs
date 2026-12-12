// Keizersgracht 374 · pand 174329 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174329",
  origin: [120740.15,486976.13],
  groundHeight: 43.81,
  groundSamplePoints: [[8.337,-0.629],[8.433,0.801],[8.242,-2.06],[9.385,-0.699]],
  groundNapM: 0.82,
  parts: [
  {
    vertices: [
      [-7.895,3.3,-0.55],
      [7.182,2.338,-0.55],
      [6.801,-3.386,-0.55],
      [-6.364,-2.543,-0.55],
      [-6.145,0.894,-0.55],
      [-8.04,1.037,-0.55],
      [-6.604,0.928,-0.55],
      [-5.976,3.178,-0.55],
      [-7.895,3.3,12.56],
      [-8.04,1.037,12.671],
      [-6.364,-2.543,13.359],
      [6.801,-3.386,13.814],
      [-6.604,0.928,13.439],
      [-6.604,0.928,12.667],
      [-6.145,0.894,13.455],
      [7.182,2.338,13.974],
      [-6.819,1.25,13.44],
      [-6.819,1.25,12.652],
      [-5.976,3.178,12.554],
      [-5.976,3.178,13.519],
      [-5.916,1.266,12.646],
      [-5.916,1.266,13.473],
    ],
    faces: [
      [0,6,5],
      [6,0,7],
      [4,1,2],
      [2,3,4],
      [6,7,4],
      [1,4,7],
      [8,0,5],
      [5,9,8],
      [10,3,2],
      [2,11,10],
      [13,6,4],
      [13,14,12],
      [14,13,4],
      [1,15,11],
      [11,2,1],
      [13,5,6],
      [5,13,9],
      [16,17,13],
      [13,12,16],
      [0,8,18],
      [18,7,0],
      [18,19,15],
      [1,7,18],
      [18,15,1],
      [19,18,20],
      [20,21,19],
      [17,16,20],
      [21,20,16],
      [10,4,3],
      [4,10,14],
      [9,13,17],
      [18,8,17],
      [17,20,18],
      [9,17,8],
      [16,12,21],
      [15,19,21],
      [10,11,21],
      [14,21,12],
      [15,21,11],
      [21,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.799,-3.401],[7.181,2.322]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.78,0.72],[4.86,7.02,0.58],[7.92,10.09,0.58],[10.99,13.16,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.8,
    sill: true,
    ledge: 4.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-374-12174329-amsterdam",
  name: "Keizersgracht 374 · pand 174329",
  description: "De gevel aan de waterzijde is circa 5,74 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00769/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
