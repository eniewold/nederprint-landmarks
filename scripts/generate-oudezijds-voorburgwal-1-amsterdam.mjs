// Oudezijds Voorburgwal 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171494",
  origin: [121849.37,487595.37],
  groundHeight: 44.429,
  groundSamplePoints: [[-8.373,5.147],[-7.745,6.099],[-9.0,4.194],[-9.249,5.725]],
  groundNapM: 1.439,
  parts: [
  {
    vertices: [
      [8.349,-2.337,-0.55],
      [6.04,-6.387,-0.55],
      [-8.501,2.503,-0.55],
      [-5.989,6.312,-0.55],
      [-7.321,4.293,-0.55],
      [6.974,-4.749,-0.55],
      [-5.989,6.312,11.702],
      [-7.321,4.293,15.4],
      [8.349,-2.337,11.336],
      [-8.501,2.503,11.813],
      [6.04,-6.387,12.427],
      [6.974,-4.749,15.578],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [6,3,4],
      [4,7,6],
      [3,6,8],
      [8,0,3],
      [9,4,2],
      [4,9,7],
      [9,2,1],
      [1,10,9],
      [5,11,10],
      [10,1,5],
      [0,8,5],
      [11,5,8],
      [10,11,7],
      [7,9,10],
      [6,7,11],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.99,6.309],[-8.501,2.499]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.1,0.65],[7.11,9.05,0.65],[10.06,11.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.63,
    sill: false,
    ledge: 3.5,
    top: {"center":2.28,"width":3.48,"peak":16.73,"eave":12.48,"form":"hals","depth":0.17},
  },
  {
    line: [[6.039,-6.391],[8.349,-2.341]],
    margin: 0.37,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.02,0.65],[4.21,6.19,0.65],[7.2,9.18,0.65],[10.19,12.17,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-1-amsterdam",
  name: "Oudezijds Voorburgwal 1",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02017/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
