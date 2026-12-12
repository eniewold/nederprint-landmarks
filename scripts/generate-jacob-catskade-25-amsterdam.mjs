// Jacob Catskade 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161155",
  origin: [120314.88,488260.25],
  groundHeight: 43.388,
  groundSamplePoints: [[-2.705,7.077],[-4.105,6.539],[-1.304,7.615],[-3.081,8.057]],
  groundNapM: 0.398,
  parts: [
  {
    vertices: [
      [-5.021,4.742,-0.55],
      [0.579,6.894,-0.55],
      [5.014,-4.738,-0.55],
      [-0.59,-6.877,-0.55],
      [0.579,6.894,16.091],
      [-5.021,4.742,16.09],
      [5.014,-4.738,15.302],
      [-0.59,-6.877,15.302],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.58,6.892],[-5.021,4.741]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.55,0.72],[4.74,7.52,0.65],[8.53,11.32,0.65],[12.33,15.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.03,
    sill: false,
    ledge: 4.35,
    top: {"center":3.0,"width":4.92,"peak":18.61,"eave":15.88,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-25-amsterdam",
  name: "Jacob Catskade 25",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00326/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
