// Keizersgracht 765 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182814",
  origin: [121867.21,486404.97],
  groundHeight: 43.964,
  groundSamplePoints: [[1.049,-3.5],[3.124,-2.883],[-1.025,-4.117],[1.349,-4.506]],
  groundNapM: 0.974,
  parts: [
  {
    vertices: [
      [4.813,-0.984,-0.55],
      [-3.483,-3.452,-0.55],
      [-4.838,0.928,-0.55],
      [3.509,3.444,-0.55],
      [4.283,0.817,-0.55],
      [-4.059,-1.593,-0.55],
      [-4.059,-1.593,13.568],
      [-3.483,-3.452,10.605],
      [-4.838,0.928,9.837],
      [3.509,3.444,9.558],
      [4.283,0.817,13.432],
      [4.813,-0.984,10.573],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [7,10,6],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.484,-3.44],[4.813,-0.972]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.14,0.72],[5.22,7.52,0.58],[8.42,10.72,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.36,
    sill: true,
    ledge: 4.66,
    top: {"center":4.33,"width":7.58,"peak":13.75,"eave":11.21,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-765-amsterdam",
  name: "Keizersgracht 765",
  description: "De gevel aan de waterzijde is circa 8,66 m breed met tuitgevel. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00972/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
