// Reguliersgracht 37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178672",
  origin: [121558.08,486313.66],
  groundHeight: 44.378,
  groundSamplePoints: [[-4.353,0.606],[-5.36,-0.294],[-5.317,-1.142],[-5.402,0.554]],
  groundNapM: 1.388,
  parts: [
  {
    vertices: [
      [-2.878,-1.858,-0.55],
      [-3.047,1.533,-0.55],
      [2.824,1.688,-0.55],
      [3.341,-1.0,-0.55],
      [3.392,-1.199,-0.55],
      [3.16,-0.059,-0.55],
      [-2.954,-0.336,-0.55],
      [-2.954,-0.336,11.419],
      [-2.878,-1.858,8.834],
      [-3.047,1.533,8.246],
      [2.824,1.688,8.561],
      [3.392,-1.199,9.602],
      [3.341,-1.0,9.943],
      [3.16,-0.059,11.549],
    ],
    faces: [
      [3,4,0],
      [2,6,1],
      [6,2,5],
      [5,3,0],
      [6,5,0],
      [8,6,0],
      [6,8,7],
      [9,1,6],
      [6,7,9],
      [1,9,2],
      [10,2,9],
      [8,0,4],
      [4,11,8],
      [3,12,11],
      [11,4,3],
      [2,10,5],
      [13,5,10],
      [5,13,12],
      [12,3,5],
      [9,7,10],
      [13,10,7],
      [12,13,7],
      [12,8,11],
      [8,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.047,1.521],[-2.878,-1.87]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.43,0.72],[4.51,6.29,0.58],[7.19,8.97,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.61,
    sill: true,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-37-amsterdam",
  name: "Reguliersgracht 37",
  description: "De gevel aan de waterzijde is circa 3,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02043/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
