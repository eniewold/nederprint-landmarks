// Jacob Catskade 27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158067",
  origin: [120309.27,488258.11],
  groundHeight: 43.377,
  groundSamplePoints: [[-2.694,7.087],[-4.098,6.559],[-1.29,7.616],[-3.064,8.07]],
  groundNapM: 0.387,
  parts: [
  {
    vertices: [
      [5.02,-4.736,-0.55],
      [-0.587,-6.872,-0.55],
      [-5.026,4.769,-0.55],
      [-4.931,4.771,-0.55],
      [0.589,6.883,-0.55],
      [-0.587,-6.872,15.301],
      [5.02,-4.736,15.316],
      [0.589,6.883,16.104],
      [-4.931,4.771,16.089],
      [-5.026,4.769,16.091],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [3,8,4],
      [7,4,8],
      [2,9,8],
      [8,3,2],
      [5,2,1],
      [2,5,9],
      [4,7,6],
      [6,0,4],
      [9,5,8],
      [6,7,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.589,6.881],[-5.026,4.767]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.29,3.59,0.72],[4.74,7.52,0.65],[8.53,11.32,0.65],[12.33,15.12,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.04,
    sill: false,
    ledge: 4.35,
    top: {"center":3.0,"width":4.92,"peak":18.56,"eave":15.89,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-27-amsterdam",
  name: "Jacob Catskade 27",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00327/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
