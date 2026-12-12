// Rini Ottehof 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012245948",
  origin: [129323.4,484497.0],
  groundHeight: 44.549,
  groundSamplePoints: [[-5.731,5.031],[-6.62,4.019],[-4.842,6.045],[-6.52,5.724]],
  groundNapM: 1.559,
  parts: [
  {
    vertices: [
      [-6.493,2.117,-0.55],
      [-2.938,6.168,-0.55],
      [6.488,-2.096,-0.55],
      [2.918,-6.165,-0.55],
      [1.077,-4.545,-0.55],
      [4.594,-0.437,-0.55],
      [-6.493,2.117,5.994],
      [1.077,-4.545,3.01],
      [1.077,-4.545,6.029],
      [4.594,-0.437,2.995],
      [4.594,-0.437,6.018],
      [2.918,-6.165,3.146],
      [-2.938,6.168,5.983],
      [6.488,-2.096,3.135],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,7],
      [8,7,10],
      [7,4,3],
      [3,11,7],
      [12,1,0],
      [0,6,12],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [2,13,3],
      [11,3,13],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.938,6.167],[-6.494,2.115]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.7,0.72],[3.89,5.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.95,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "rini-ottehof-20-amsterdam",
  name: "Rini Ottehof 20",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/09/10/TMX7316010203-001921/pano_0001_000161/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
