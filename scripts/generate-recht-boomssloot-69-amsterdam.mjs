// Recht Boomssloot 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182153",
  origin: [122066.86,487269.4],
  groundHeight: 44.105,
  groundSamplePoints: [[-4.307,-4.756],[-3.085,-5.876],[-5.53,-3.636],[-5.017,-5.53]],
  groundNapM: 1.115,
  parts: [
  {
    vertices: [
      [-5.728,-1.624,-0.55],
      [-5.688,-1.577,-0.55],
      [-5.835,-1.513,-0.55],
      [0.749,5.988,-0.55],
      [5.927,1.447,-0.55],
      [-0.951,-6.001,-0.55],
      [3.374,3.686,-0.55],
      [-3.307,-3.842,-0.55],
      [-0.951,-6.001,13.202],
      [5.927,1.447,12.979],
      [-5.835,-1.513,12.984],
      [-5.688,-1.577,13.197],
      [-5.728,-1.624,13.198],
      [0.749,5.988,12.969],
      [-3.307,-3.842,17.776],
      [3.374,3.686,17.839],
    ],
    faces: [
      [5,6,4],
      [6,5,7],
      [7,0,1],
      [1,2,3],
      [1,6,7],
      [6,1,3],
      [4,9,5],
      [8,5,9],
      [10,2,1],
      [1,11,10],
      [11,1,0],
      [0,12,11],
      [13,3,2],
      [2,10,13],
      [8,7,5],
      [7,8,14],
      [6,15,9],
      [9,4,6],
      [12,0,7],
      [7,14,12],
      [3,13,6],
      [15,6,13],
      [8,9,14],
      [15,14,9],
      [15,13,10],
      [11,12,14],
      [15,10,11],
      [11,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.841,-1.52],[-0.95,-6.0]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.29,0.72],[4.48,6.73,0.65],[7.74,10.0,0.65],[11.01,13.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.9,
    sill: false,
    ledge: 3.81,
    top: {"center":3.32,"width":5.55,"peak":17.49,"eave":13.75,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-69-amsterdam",
  name: "Recht Boomssloot 69",
  description: "De gevel aan de waterzijde is circa 6,63 m breed met tuitgevel. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00557/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
