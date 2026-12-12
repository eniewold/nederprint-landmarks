// Amstel 260 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182632",
  origin: [121914.24,486287.74],
  groundHeight: 44.082,
  groundSamplePoints: [[5.985,1.791],[5.687,2.759],[6.284,0.824],[6.989,2.101]],
  groundNapM: 1.092,
  parts: [
  {
    vertices: [
      [5.292,-0.541,-0.55],
      [-4.027,-3.377,-0.55],
      [-5.273,0.615,-0.55],
      [4.098,3.328,-0.55],
      [-4.648,-1.39,-0.55],
      [0.885,2.398,-0.55],
      [4.715,1.329,-0.55],
      [-4.027,-3.377,13.961],
      [5.292,-0.541,14.177],
      [-5.273,0.615,16.355],
      [-4.648,-1.39,16.545],
      [0.718,0.168,17.421],
      [0.718,0.168,16.634],
      [-4.648,-1.39,17.414],
      [0.885,2.398,16.457],
      [0.885,2.398,14.048],
      [4.098,3.328,14.056],
      [4.715,1.329,17.426],
      [0.759,0.717,16.59],
    ],
    faces: [
      [4,2,5],
      [5,3,6],
      [5,0,1],
      [1,4,5],
      [0,5,6],
      [7,1,0],
      [0,8,7],
      [9,2,4],
      [4,10,9],
      [10,13,12],
      [11,12,13],
      [2,9,15],
      [15,5,2],
      [14,15,9],
      [5,15,3],
      [16,3,15],
      [7,4,1],
      [10,7,13],
      [4,7,10],
      [6,17,8],
      [8,0,6],
      [3,16,6],
      [17,6,16],
      [12,11,18],
      [14,18,15],
      [8,17,11],
      [11,13,7],
      [7,8,11],
      [9,10,12],
      [18,14,9],
      [9,12,18],
      [17,16,18],
      [18,11,17],
      [15,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.293,-0.542],[4.098,3.328]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.84,0.72],[5.03,7.56,0.65],[8.3,10.82,0.65],[11.54,14.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.99,
    sill: false,
    ledge: 4.08,
    top: {"center":2.03,"width":2.97,"peak":18.0,"eave":14.84,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-260-amsterdam",
  name: "Amstel 260",
  description: "De gevel aan de waterzijde is circa 4,05 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01258/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
