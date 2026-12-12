// Roetersstraat 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181276",
  origin: [122522.71,486264.13],
  groundHeight: 44.503,
  groundSamplePoints: [[6.998,-2.693],[8.031,-2.883],[7.249,-1.331],[8.281,-1.521]],
  groundNapM: 1.513,
  parts: [
  {
    vertices: [
      [-5.411,3.818,-0.55],
      [6.419,1.641,-0.55],
      [5.417,-3.809,-0.55],
      [-6.417,-1.653,-0.55],
      [4.282,-3.602,-0.55],
      [5.452,1.818,-0.55],
      [5.452,1.818,17.038],
      [-5.411,3.818,17.088],
      [6.419,1.641,15.117],
      [-6.417,-1.653,17.11],
      [4.282,-3.602,17.059],
      [5.417,-3.809,14.806],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,6],
      [6,5,0],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [10,3,4],
      [3,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.42,-3.811],[6.422,1.638]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.27,4.09,0.72],[5.15,7.81,0.58],[8.71,11.37,0.58],[12.27,14.93,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.85,
    sill: true,
    ledge: 4.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "roetersstraat-18-amsterdam",
  name: "Roetersstraat 18",
  description: "De gevel aan de waterzijde is circa 5,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02627/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
