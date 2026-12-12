// Admiralengracht 162 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012093773",
  origin: [118913.28,487068.35],
  groundHeight: 43.588,
  groundSamplePoints: [[-6.519,-1.167],[-6.797,0.396],[-6.24,-2.73],[-7.552,-1.351]],
  groundNapM: 0.598,
  parts: [
  {
    vertices: [
      [4.543,4.021,-0.55],
      [4.526,4.118,-0.55],
      [4.624,4.136,-0.55],
      [5.754,-2.212,-0.55],
      [-4.633,-4.063,-0.55],
      [-5.746,2.188,-0.55],
      [5.754,-2.212,12.494],
      [4.624,4.136,12.56],
      [4.526,4.118,12.562],
      [4.543,4.021,12.561],
      [-5.746,2.188,12.747],
      [-4.633,-4.063,12.682],
    ],
    faces: [
      [0,1,2],
      [0,4,5],
      [0,2,3],
      [4,0,3],
      [2,7,6],
      [6,3,2],
      [9,1,0],
      [1,9,8],
      [1,8,7],
      [7,2,1],
      [5,10,9],
      [9,0,5],
      [11,5,4],
      [5,11,10],
      [6,4,3],
      [4,6,11],
      [9,10,11],
      [7,8,9],
      [9,11,6],
      [6,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.746,2.195],[-4.633,-4.056]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.26,0.72],[4.31,6.25,0.65],[7.09,9.03,0.65],[10.35,12.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.65,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-162-amsterdam",
  name: "Admiralengracht 162",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-53-19_00051/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
