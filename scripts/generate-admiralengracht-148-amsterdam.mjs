// Admiralengracht 148 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142326",
  origin: [118924.76,487003.18],
  groundHeight: 43.568,
  groundSamplePoints: [[-6.275,-1.133],[-5.99,-2.733],[-6.561,0.466],[-7.309,-1.318]],
  groundNapM: 0.578,
  parts: [
  {
    vertices: [
      [-5.516,2.296,-0.55],
      [4.377,4.086,-0.55],
      [5.535,-2.311,-0.55],
      [-4.376,-4.102,-0.55],
      [-0.263,3.247,-0.55],
      [1.065,-3.118,-0.55],
      [-0.263,3.247,15.061],
      [-0.263,3.247,12.579],
      [-5.516,2.296,15.215],
      [4.377,4.086,12.51],
      [-4.376,-4.102,15.221],
      [1.065,-3.118,12.49],
      [1.065,-3.118,15.062],
      [5.535,-2.311,12.424],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,8,7],
      [7,4,0],
      [6,7,8],
      [4,7,9],
      [9,1,4],
      [11,3,5],
      [11,12,10],
      [3,11,10],
      [7,6,12],
      [12,11,7],
      [1,9,13],
      [13,2,1],
      [8,0,3],
      [3,10,8],
      [13,5,2],
      [5,13,11],
      [12,6,10],
      [8,10,6],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.517,2.303],[-4.376,-4.096]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.92,0.65],[6.93,8.79,0.65],[9.8,11.66,0.65],[12.67,14.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.17,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-148-amsterdam",
  name: "Admiralengracht 148",
  description: "De gevel aan de waterzijde is circa 6,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01234/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
