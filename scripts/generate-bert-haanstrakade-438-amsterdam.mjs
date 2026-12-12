// Bert Haanstrakade 438 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248132",
  origin: [128741.98,485455.09],
  groundHeight: 44.906,
  groundSamplePoints: [[-4.303,-4.893],[-3.29,-5.783],[-5.316,-4.002],[-4.996,-5.681]],
  groundNapM: 1.916,
  parts: [
  {
    vertices: [
      [-1.386,-5.663,-0.55],
      [-5.437,-2.102,-0.55],
      [1.384,5.665,-0.55],
      [5.435,2.106,-0.55],
      [1.363,-2.532,-0.55],
      [-2.942,0.74,-0.55],
      [5.435,2.106,12.652],
      [1.384,5.665,12.674],
      [1.363,-2.532,12.517],
      [1.363,-2.532,9.537],
      [-2.942,0.74,9.574],
      [-2.942,0.74,12.531],
      [-5.437,-2.102,9.646],
      [-1.386,-5.663,9.616],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [10,2,5],
      [10,11,7],
      [2,10,7],
      [8,10,9],
      [10,8,11],
      [10,5,1],
      [1,12,10],
      [13,1,0],
      [1,13,12],
      [4,9,0],
      [13,0,9],
      [6,7,8],
      [11,8,7],
      [10,12,13],
      [13,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.437,-2.098],[-1.386,-5.66]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.05,0.65],[7.06,8.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.58,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "bert-haanstrakade-438-amsterdam",
  name: "Bert Haanstrakade 438",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00821/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
