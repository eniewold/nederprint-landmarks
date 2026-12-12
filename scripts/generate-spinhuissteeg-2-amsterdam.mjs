// Spinhuissteeg 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178655",
  origin: [121561.73,487067.95],
  groundHeight: 43.731,
  groundSamplePoints: [[-5.491,3.109],[-5.121,3.776],[-5.861,2.441],[-6.409,3.618]],
  groundNapM: 0.741,
  parts: [
  {
    vertices: [
      [-5.054,1.109,-0.55],
      [-3.613,3.624,-0.55],
      [-3.621,3.693,-0.55],
      [-3.574,3.779,-0.55],
      [2.741,0.153,-0.55],
      [4.819,-0.551,-0.55],
      [4.654,-1.098,-0.55],
      [3.711,-3.888,-0.55],
      [4.401,-1.849,-0.55],
      [-4.08,2.866,-0.55],
      [4.401,-1.849,15.385],
      [4.654,-1.098,13.91],
      [4.819,-0.551,12.851],
      [2.741,0.153,13.599],
      [-4.08,2.866,15.383],
      [-5.054,1.109,11.92],
      [-3.613,3.624,13.699],
      [-3.621,3.693,13.592],
      [-3.574,3.779,13.406],
      [3.711,-3.888,11.736],
    ],
    faces: [
      [4,7,0],
      [4,9,1],
      [1,2,3],
      [4,5,6],
      [7,4,8],
      [1,3,4],
      [8,4,6],
      [9,4,0],
      [6,11,8],
      [10,8,11],
      [5,12,6],
      [11,6,12],
      [4,13,12],
      [12,5,4],
      [15,9,0],
      [9,15,14],
      [16,1,9],
      [9,14,16],
      [17,2,1],
      [1,16,17],
      [18,3,2],
      [2,17,18],
      [3,18,4],
      [13,4,18],
      [19,0,7],
      [0,19,15],
      [8,10,19],
      [19,7,8],
      [19,14,15],
      [14,19,10],
      [18,17,16],
      [11,12,13],
      [14,10,13],
      [13,18,16],
      [11,13,10],
      [13,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.57,3.789],[-5.051,1.119]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.6,0.72],[4.68,6.71,0.58],[7.61,9.65,0.58],[10.55,12.58,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.22,
    sill: true,
    ledge: 4.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "spinhuissteeg-2-amsterdam",
  name: "Spinhuissteeg 2",
  description: "De gevel aan de waterzijde is circa 3,05 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01442/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
