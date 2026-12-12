// Geldersekade 27–29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182260",
  origin: [121989.99,487616.99],
  groundHeight: 44.419,
  groundSamplePoints: [[-7.739,4.594],[-8.058,3.584],[-7.419,5.604],[-6.738,4.278]],
  groundNapM: 1.429,
  parts: [
  {
    vertices: [
      [4.684,-5.917,-0.55],
      [-5.885,1.787,-0.55],
      [-6.09,1.854,-0.55],
      [-4.812,5.894,-0.55],
      [6.007,-1.743,-0.55],
      [5.383,-3.711,-0.55],
      [-5.46,3.844,-0.55],
      [6.007,-1.743,10.541],
      [-4.812,5.894,10.505],
      [-5.46,3.844,13.927],
      [-5.885,1.787,10.732],
      [4.684,-5.917,10.171],
      [-6.09,1.854,10.628],
      [5.383,-3.711,13.826],
    ],
    faces: [
      [5,0,1],
      [1,2,6],
      [6,3,4],
      [4,5,1],
      [1,6,4],
      [3,8,4],
      [7,4,8],
      [8,3,6],
      [6,9,8],
      [11,1,0],
      [1,11,10],
      [12,2,1],
      [1,10,12],
      [12,6,2],
      [6,12,9],
      [5,13,11],
      [11,0,5],
      [4,7,5],
      [13,5,7],
      [9,12,10],
      [9,11,13],
      [11,9,10],
      [7,8,13],
      [9,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.811,5.89],[-6.09,1.85]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.24,0.72],[5.32,7.72,0.58],[8.62,11.02,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.66,
    sill: true,
    ledge: 4.76,
    top: {"center":2.12,"width":3.16,"peak":14.63,"eave":11.51,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-2729-amsterdam",
  name: "Geldersekade 27–29",
  description: "De gevel aan de waterzijde is circa 4,24 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03716/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
