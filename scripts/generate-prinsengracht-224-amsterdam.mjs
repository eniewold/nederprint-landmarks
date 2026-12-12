// Prinsengracht 224 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173944",
  origin: [120632.53,487325.21],
  groundHeight: 43.648,
  groundSamplePoints: [[7.027,2.109],[6.924,0.704],[7.13,3.513],[8.075,2.032]],
  groundNapM: 0.658,
  parts: [
  {
    vertices: [
      [-4.707,-4.713,-0.55],
      [-6.601,-0.092,-0.55],
      [5.888,5.03,-0.55],
      [5.892,4.913,-0.55],
      [5.476,-0.587,-0.55],
      [5.368,-0.58,-0.55],
      [-5.724,-2.231,-0.55],
      [5.682,2.143,-0.55],
      [5.368,-0.58,12.446],
      [5.476,-0.587,12.378],
      [5.682,2.143,16.18],
      [-5.724,-2.231,16.245],
      [-4.707,-4.713,12.119],
      [5.888,5.03,12.105],
      [-6.601,-0.092,12.661],
      [5.892,4.913,12.277],
    ],
    faces: [
      [3,1,2],
      [1,3,7],
      [7,4,5],
      [5,0,6],
      [5,1,7],
      [1,5,6],
      [9,5,4],
      [5,9,8],
      [7,10,9],
      [9,4,7],
      [12,6,0],
      [6,12,11],
      [1,14,13],
      [13,2,1],
      [12,0,5],
      [5,8,12],
      [2,13,3],
      [15,3,13],
      [3,15,7],
      [10,7,15],
      [14,1,6],
      [6,11,14],
      [13,14,15],
      [10,15,11],
      [11,15,14],
      [10,11,12],
      [8,9,10],
      [10,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.475,-0.601],[5.887,5.016]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.65,0.72],[4.73,6.8,0.58],[7.7,9.77,0.58],[10.67,12.74,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 13.38,
    sill: false,
    ledge: 4.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-224-amsterdam",
  name: "Prinsengracht 224",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01052/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
