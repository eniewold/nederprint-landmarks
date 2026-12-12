// Nieuwe Prinsengracht 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180469",
  origin: [122428.38,486306.61],
  groundHeight: 43.862,
  groundSamplePoints: [[-2.399,8.169],[-3.603,7.816],[-1.195,8.522],[-2.694,9.177]],
  groundNapM: 0.872,
  parts: [
  {
    vertices: [
      [4.421,-6.162,-0.55],
      [-0.397,-7.576,-0.55],
      [-4.432,6.17,-0.55],
      [0.385,7.582,-0.55],
      [-0.397,-7.576,15.976],
      [4.421,-6.162,15.933],
      [0.385,7.582,16.76],
      [-4.432,6.17,16.803],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.389,7.579],[-4.428,6.168]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.67,0.72],[4.75,6.91,0.58],[7.81,9.96,0.58],[10.86,13.02,0.58],[13.92,16.07,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.71,
    sill: true,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-80-amsterdam",
  name: "Nieuwe Prinsengracht 80",
  description: "De gevel aan de waterzijde is circa 5,02 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02514/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
