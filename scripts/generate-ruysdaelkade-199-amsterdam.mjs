// Ruysdaelkade 199 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165987",
  origin: [120917.12,484986.36],
  groundHeight: 43.792,
  groundSamplePoints: [[-7.54,-1.09],[-7.537,-2.647],[-7.543,0.467],[-8.59,-1.092]],
  groundNapM: 0.802,
  parts: [
  {
    vertices: [
      [-6.198,2.014,-0.55],
      [5.734,4.161,-0.55],
      [6.656,-1.839,-0.55],
      [-6.184,-4.215,-0.55],
      [-5.514,2.136,-0.55],
      [-5.54,-4.095,-0.55],
      [5.734,4.161,15.993],
      [-5.514,2.136,13.526],
      [-5.514,2.136,15.322],
      [6.656,-1.839,15.971],
      [-6.198,2.014,13.34],
      [-6.184,-4.215,13.381],
      [-5.54,-4.095,13.556],
      [-5.54,-4.095,15.242],
    ],
    faces: [
      [5,0,4],
      [4,1,2],
      [0,5,3],
      [4,2,5],
      [7,8,6],
      [1,4,7],
      [7,6,1],
      [1,6,9],
      [9,2,1],
      [10,0,3],
      [3,11,10],
      [11,3,5],
      [5,12,11],
      [13,7,12],
      [7,13,8],
      [12,5,2],
      [12,9,13],
      [9,12,2],
      [0,10,4],
      [7,4,10],
      [6,8,9],
      [13,9,8],
      [11,12,10],
      [7,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.197,2.027],[-6.183,-4.201]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.37,6.51,0.65],[7.52,9.66,0.65],[10.67,12.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.45,
    sill: false,
    ledge: 3.7,
    top: {"center":3.11,"width":5.15,"peak":17.37,"eave":13.3,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-199-amsterdam",
  name: "Ruysdaelkade 199",
  description: "De gevel aan de waterzijde is circa 6,23 m breed met halsgevel. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_12-19-22_01478/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
