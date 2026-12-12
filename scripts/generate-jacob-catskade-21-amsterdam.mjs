// Jacob Catskade 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153587",
  origin: [120326.09,488264.53],
  groundHeight: 43.47,
  groundSamplePoints: [[-2.697,7.076],[-1.294,7.608],[-4.1,6.544],[-3.069,8.058]],
  groundNapM: 0.48,
  parts: [
  {
    vertices: [
      [5.017,-4.743,-0.55],
      [-0.589,-6.881,-0.55],
      [-5.024,4.751,-0.55],
      [0.586,6.878,-0.55],
      [-0.589,-6.881,15.247],
      [5.017,-4.743,15.271],
      [0.586,6.878,16.064],
      [-5.024,4.751,16.041],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.587,6.877],[-5.024,4.75]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.47,3.75,0.72],[4.72,7.5,0.65],[8.51,11.28,0.65],[12.29,15.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.99,
    sill: false,
    ledge: 4.33,
    top: {"center":3.0,"width":4.92,"peak":18.5,"eave":15.84,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-21-amsterdam",
  name: "Jacob Catskade 21",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00324/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
