// Scheepsbouwweg 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254500",
  origin: [121813.8,490967.38],
  groundHeight: 43.001,
  groundSamplePoints: [[-5.047,3.198],[-6.059,3.475]],
  groundNapM: 0.011,
  parts: [
  {
    vertices: [
      [-3.283,4.54,-0.55],
      [5.126,2.236,-0.55],
      [3.305,-4.501,-0.55],
      [-5.126,-2.19,-0.55],
      [3.305,-4.501,10.68],
      [5.126,2.236,10.691],
      [-5.126,-2.19,4.4],
      [-3.283,4.54,5.074],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,4],
      [4,2,1],
      [4,3,2],
      [3,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.125,2.221],[-3.284,4.524]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.03,
    sill: false,
    ledge: 3.26,
    top: {"center":4.36,"width":7.64,"peak":10.32,"eave":5.88,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.126,-2.205],[3.305,-4.516]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.47,0.65],[3.66,4.86,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-40-amsterdam",
  name: "Scheepsbouwweg 40",
  description: "De gevel aan de waterzijde is circa 8,72 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01385/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
