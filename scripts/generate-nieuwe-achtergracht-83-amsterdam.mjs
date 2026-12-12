// Nieuwe Achtergracht 83 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180456",
  origin: [122427.95,486231.04],
  groundHeight: 43.778,
  groundSamplePoints: [[2.058,-6.837],[3.399,-6.436],[0.716,-7.238],[2.358,-7.843]],
  groundNapM: 0.788,
  parts: [
  {
    vertices: [
      [4.351,-4.739,-0.55],
      [-1.015,-6.344,-0.55],
      [-4.364,4.742,-0.55],
      [0.998,6.361,-0.55],
      [-1.015,-6.344,16.233],
      [4.351,-4.739,16.242],
      [0.998,6.361,15.503],
      [-4.364,4.742,15.495],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-1.012,-6.346],[4.354,-4.742]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.14,0.72],[4.81,7.63,0.65],[8.6,11.43,0.65],[12.44,15.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.18,
    sill: false,
    ledge: 4.38,
    top: {"center":2.8,"width":4.52,"peak":18.72,"eave":16.03,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-83-amsterdam",
  name: "Nieuwe Achtergracht 83",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02338/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
