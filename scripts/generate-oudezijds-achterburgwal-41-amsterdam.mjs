// Oudezijds Achterburgwal 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177916",
  origin: [121786.6,487415.82],
  groundHeight: 44.537,
  groundSamplePoints: [[-6.567,3.42],[-5.967,4.28],[-7.167,2.559],[-7.428,4.02]],
  groundNapM: 1.547,
  parts: [
  {
    vertices: [
      [-4.259,4.374,-0.55],
      [6.124,-0.127,-0.55],
      [4.166,-4.749,-0.55],
      [-6.658,0.93,-0.55],
      [5.258,-2.171,-0.55],
      [-5.308,2.87,-0.55],
      [6.124,-0.127,11.004],
      [-4.259,4.374,11.492],
      [5.258,-2.171,14.251],
      [5.258,-2.171,14.436],
      [2.825,-0.961,14.333],
      [4.166,-4.749,9.634],
      [-6.658,0.93,10.439],
      [-5.308,2.87,14.287],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [0,7,6],
      [6,1,0],
      [8,9,10],
      [4,8,11],
      [11,2,4],
      [11,3,2],
      [3,11,12],
      [1,6,4],
      [8,4,6],
      [9,8,6],
      [7,0,5],
      [5,13,7],
      [12,5,3],
      [5,12,13],
      [6,7,10],
      [10,9,6],
      [13,10,7],
      [10,13,12],
      [10,11,8],
      [11,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.26,4.369],[-6.659,0.927]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.43,0.72],[3.95,5.66,0.58],[7.03,8.75,0.58],[9.74,11.45,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.81,
    sill: true,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-41-amsterdam",
  name: "Oudezijds Achterburgwal 41",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01525/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
