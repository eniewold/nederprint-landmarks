// Oudezijds Voorburgwal 298 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179547",
  origin: [121439.39,487106.88],
  groundHeight: 44.002,
  groundSamplePoints: [[6.289,-0.793],[5.912,-2.21],[6.667,0.624],[7.304,-1.063]],
  groundNapM: 1.012,
  parts: [
  {
    vertices: [
      [-5.033,3.2,-0.55],
      [5.736,2.378,-0.55],
      [4.226,-3.29,-0.55],
      [-4.984,-2.611,-0.55],
      [-5.01,0.418,-0.55],
      [4.994,-0.41,-0.55],
      [-5.033,3.2,12.834],
      [-5.01,0.418,17.468],
      [-4.984,-2.611,12.27],
      [5.736,2.378,12.657],
      [4.994,-0.41,17.414],
      [4.226,-3.29,12.364],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [11,10,7],
      [7,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.23,-3.28],[5.74,2.389]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.11,0.72],[4.19,5.72,0.58],[6.62,8.16,0.58],[9.06,10.59,0.58],[11.49,13.03,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.39,
    sill: true,
    ledge: 3.35,
    top: {"center":2.93,"width":4.79,"peak":19.87,"eave":13.24,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-298-amsterdam",
  name: "Oudezijds Voorburgwal 298",
  description: "De gevel aan de waterzijde is circa 5,87 m breed met halsgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02149/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
