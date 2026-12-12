// Houtmankade 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153757",
  origin: [120865.73,489223.67],
  groundHeight: 44.708,
  groundSamplePoints: [[-6.037,1.432],[-5.447,3.478],[-6.627,-0.613],[-7.046,1.723]],
  groundNapM: 1.718,
  parts: [
  {
    vertices: [
      [-3.56,5.152,-0.55],
      [5.733,3.184,-0.55],
      [4.147,-4.306,-0.55],
      [3.041,-4.073,-0.55],
      [2.79,-5.117,-0.55],
      [-5.919,-3.03,-0.55],
      [1.154,4.154,-0.55],
      [-1.213,-4.158,-0.55],
      [5.733,3.184,15.186],
      [1.154,4.154,19.284],
      [3.041,-4.073,15.77],
      [4.147,-4.306,14.78],
      [-3.56,5.152,15.091],
      [-5.919,-3.03,15.129],
      [2.79,-5.117,15.738],
      [-1.213,-4.158,19.348],
    ],
    faces: [
      [3,6,1],
      [1,2,3],
      [3,4,7],
      [7,5,0],
      [7,6,3],
      [6,7,0],
      [6,9,8],
      [8,1,6],
      [11,3,2],
      [3,11,10],
      [1,8,11],
      [11,2,1],
      [12,0,5],
      [5,13,12],
      [3,10,14],
      [14,4,3],
      [14,7,4],
      [7,14,15],
      [13,5,7],
      [7,15,13],
      [0,12,6],
      [9,6,12],
      [8,9,10],
      [10,11,8],
      [15,14,10],
      [15,10,9],
      [13,15,12],
      [9,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.56,5.149],[-5.92,-3.033]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.37,0.72],[4.45,6.38,0.58],[7.28,9.21,0.58],[10.11,12.05,0.58],[12.95,14.88,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.52,
    sill: true,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-25-amsterdam",
  name: "Houtmankade 25",
  description: "De gevel aan de waterzijde is circa 8,52 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-48-55_00135/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
