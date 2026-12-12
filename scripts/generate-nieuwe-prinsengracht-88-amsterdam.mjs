// Nieuwe Prinsengracht 88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170419",
  origin: [122447.59,486312.25],
  groundHeight: 43.848,
  groundSamplePoints: [[-2.394,8.164],[-3.595,7.815],[-1.193,8.513],[-2.687,9.172]],
  groundNapM: 0.858,
  parts: [
  {
    vertices: [
      [4.412,-6.168,-0.55],
      [-0.388,-7.576,-0.55],
      [-4.424,6.172,-0.55],
      [0.382,7.567,-0.55],
      [-0.388,-7.576,15.802],
      [4.412,-6.168,15.742],
      [0.382,7.567,16.407],
      [-4.424,6.172,16.467],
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
    line: [[0.385,7.565],[-4.42,6.17]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.58,0.72],[4.66,6.75,0.58],[7.65,9.74,0.58],[10.64,12.74,0.58],[13.64,15.73,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.37,
    sill: true,
    ledge: 4.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-88-amsterdam",
  name: "Nieuwe Prinsengracht 88",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02518/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
