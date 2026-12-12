// Recht Boomssloot 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171392",
  origin: [122028.52,487248.77],
  groundHeight: 44.221,
  groundSamplePoints: [[9.863,10.987],[10.93,10.031],[8.797,11.943],[10.564,11.769]],
  groundNapM: 1.231,
  parts: [
  {
    vertices: [
      [6.928,11.829,-0.55],
      [11.095,8.069,-0.55],
      [-6.846,-11.921,-0.55],
      [-11.082,-8.061,-0.55],
      [6.828,11.894,-0.55],
      [-8.797,-10.144,-0.55],
      [9.184,9.794,-0.55],
      [-6.846,-11.921,13.086],
      [11.095,8.069,13.203],
      [9.184,9.794,17.383],
      [-11.082,-8.061,12.656],
      [-8.797,-10.144,17.371],
      [6.828,11.894,12.57],
      [6.928,11.829,12.748],
    ],
    faces: [
      [6,5,3],
      [6,4,0],
      [5,6,1],
      [5,1,2],
      [4,6,3],
      [1,8,7],
      [7,2,1],
      [6,9,8],
      [8,1,6],
      [10,3,5],
      [5,11,10],
      [12,4,3],
      [3,10,12],
      [4,12,0],
      [13,0,12],
      [7,5,2],
      [5,7,11],
      [0,13,6],
      [9,6,13],
      [8,9,11],
      [11,7,8],
      [10,13,12],
      [9,10,11],
      [10,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.096,8.07],[6.829,11.894]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.51,6.78,0.65],[7.79,10.07,0.65],[11.08,13.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.0,
    sill: false,
    ledge: 3.84,
    top: {"center":2.86,"width":4.65,"peak":16.95,"eave":13.85,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-44-amsterdam",
  name: "Recht Boomssloot 44",
  description: "De gevel aan de waterzijde is circa 5,73 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01143/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
