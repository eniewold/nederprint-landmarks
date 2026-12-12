// Singel 387 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177209",
  origin: [121020.61,486880.34],
  groundHeight: 44.417,
  groundSamplePoints: [[-5.438,-2.739],[-5.96,-2.006],[-4.917,-3.472],[-6.294,-3.348]],
  groundNapM: 1.427,
  parts: [
  {
    vertices: [
      [3.643,3.614,-0.55],
      [5.319,-1.051,-0.55],
      [-3.295,-3.44,-0.55],
      [-5.381,-0.504,-0.55],
      [-4.642,1.112,-0.55],
      [-1.43,2.045,-0.55],
      [-1.43,2.045,13.803],
      [-4.642,1.112,13.791],
      [3.643,3.614,13.825],
      [-5.381,-0.504,13.748],
      [-3.295,-3.44,13.654],
      [5.319,-1.051,13.683],
    ],
    faces: [
      [5,1,2],
      [2,3,4],
      [1,5,0],
      [2,4,5],
      [4,7,5],
      [6,5,7],
      [5,6,0],
      [8,0,6],
      [9,4,3],
      [4,9,7],
      [10,3,2],
      [3,10,9],
      [10,2,1],
      [1,11,10],
      [0,8,11],
      [11,1,0],
      [9,10,7],
      [6,7,10],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.381,-0.49],[-3.295,-3.423]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.73,0.72],[4.81,6.94,0.58],[7.84,9.97,0.58],[10.87,13.0,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.64,
    sill: true,
    ledge: 4.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-387-amsterdam",
  name: "Singel 387",
  description: "De gevel aan de waterzijde is circa 3,6 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01373/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
