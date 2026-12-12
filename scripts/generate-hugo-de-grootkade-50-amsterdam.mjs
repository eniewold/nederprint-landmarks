// Hugo de Grootkade 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165213",
  origin: [119923.94,487363.52],
  groundHeight: 44.354,
  groundSamplePoints: [[1.693,-5.607],[2.973,-5.185],[0.413,-6.03],[2.022,-6.604]],
  groundNapM: 1.364,
  parts: [
  {
    vertices: [
      [-3.664,2.136,-0.55],
      [0.676,6.243,-0.55],
      [3.831,-3.482,-0.55],
      [-1.29,-5.172,-0.55],
      [3.453,-2.318,-0.55],
      [0.991,-4.421,-0.55],
      [-1.758,-3.731,-0.55],
      [0.676,6.243,16.58],
      [-3.664,2.136,16.717],
      [3.453,-2.318,16.934],
      [3.453,-2.318,16.405],
      [-1.758,-3.731,16.959],
      [-1.29,-5.172,14.408],
      [3.831,-3.482,14.343],
      [0.991,-4.421,14.379],
      [0.991,-4.421,17.003],
      [-0.525,-3.321,16.95],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [5,3,6],
      [6,0,4],
      [4,5,6],
      [0,8,7],
      [7,1,0],
      [1,7,10],
      [10,4,1],
      [9,10,7],
      [12,6,3],
      [6,12,11],
      [8,0,6],
      [6,11,8],
      [4,10,13],
      [13,2,4],
      [14,3,5],
      [3,14,12],
      [14,15,16],
      [13,5,2],
      [5,13,14],
      [15,14,10],
      [10,9,15],
      [12,16,11],
      [16,12,14],
      [10,14,13],
      [8,11,16],
      [9,7,8],
      [16,15,9],
      [9,8,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.29,-5.17],[3.83,-3.48]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.19,0.72],[5.27,7.77,0.58],[8.67,11.17,0.58],[12.07,14.57,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.21,
    sill: true,
    ledge: 4.71,
    top: {"center":2.7,"width":4.31,"peak":17.89,"eave":15.06,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "hugo-de-grootkade-50-amsterdam",
  name: "Hugo de Grootkade 50",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_02578/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
