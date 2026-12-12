// Nieuwe Prinsengracht 112 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181179",
  origin: [122505.21,486329.17],
  groundHeight: 44.099,
  groundSamplePoints: [[-2.402,8.181],[-3.599,7.829],[-1.205,8.534],[-2.698,9.188]],
  groundNapM: 1.109,
  parts: [
  {
    vertices: [
      [-4.419,6.183,-0.55],
      [0.37,7.593,-0.55],
      [4.411,-6.177,-0.55],
      [-0.378,-7.584,-0.55],
      [-0.818,-6.085,-0.55],
      [3.906,-4.456,-0.55],
      [-4.419,6.183,18.586],
      [-0.818,-6.085,17.945],
      [-0.818,-6.085,18.271],
      [3.906,-4.456,17.978],
      [3.906,-4.456,18.319],
      [-0.378,-7.584,17.725],
      [0.37,7.593,18.629],
      [4.411,-6.177,17.725],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.374,7.591],[-4.415,6.181]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.37,0.72],[4.45,6.42,0.58],[7.32,9.29,0.58],[10.19,12.16,0.58],[13.06,15.04,0.58],[15.94,17.91,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.55,
    sill: true,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-112-amsterdam",
  name: "Nieuwe Prinsengracht 112",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02530/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
