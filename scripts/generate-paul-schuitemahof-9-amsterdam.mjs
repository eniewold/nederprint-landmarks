// Paul Schuitemahof 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075652",
  origin: [128370.69,485660.63],
  groundHeight: 42.992,
  groundSamplePoints: [[5.049,-0.838],[-1.487,4.9]],
  groundNapM: 0.002,
  parts: [
  {
    vertices: [
      [5.824,2.081,-0.55],
      [1.312,6.039,-0.55],
      [-5.824,-2.092,-0.55],
      [-1.329,-6.039,-0.55],
      [-3.187,0.912,-0.55],
      [0.641,-3.803,-0.55],
      [1.312,6.039,13.295],
      [-3.187,0.912,10.328],
      [-3.187,0.912,13.201],
      [-0.576,-1.32,10.394],
      [-0.576,-1.32,13.223],
      [5.824,2.081,13.331],
      [-5.824,-2.092,10.673],
      [-1.329,-6.039,10.795],
      [0.641,-3.803,10.538],
      [0.641,-3.803,13.224],
    ],
    faces: [
      [4,1,0],
      [2,5,3],
      [5,2,4],
      [5,4,0],
      [7,1,4],
      [7,8,6],
      [1,7,6],
      [8,7,9],
      [9,10,8],
      [1,6,0],
      [11,0,6],
      [7,4,2],
      [2,12,7],
      [12,2,3],
      [3,13,12],
      [10,9,14],
      [14,15,10],
      [0,11,14],
      [14,5,0],
      [15,14,11],
      [5,14,3],
      [13,3,14],
      [6,8,10],
      [15,11,10],
      [6,10,11],
      [7,12,9],
      [14,9,13],
      [12,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.824,2.085],[1.312,6.042]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.41,0.72],[4.6,6.69,0.65],[7.7,9.8,0.65],[10.81,12.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.26,
    sill: false,
    ledge: 3.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-9-amsterdam",
  name: "Paul Schuitemahof 9",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000561/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
