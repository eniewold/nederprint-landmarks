// Paul Schuitemahof 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012071847",
  origin: [128469.28,485574.08],
  groundHeight: 43.121,
  groundSamplePoints: [[5.053,-0.847],[-1.475,4.897]],
  groundNapM: 0.131,
  parts: [
  {
    vertices: [
      [1.325,6.028,-0.55],
      [5.824,2.069,-0.55],
      [-1.314,-6.043,-0.55],
      [-5.824,-2.08,-0.55],
      [1.081,-3.322,-0.55],
      [-2.419,1.781,-0.55],
      [5.824,2.069,13.223],
      [1.325,6.028,13.209],
      [-2.419,1.781,10.275],
      [-2.419,1.781,13.217],
      [1.081,-3.322,10.199],
      [1.081,-3.322,13.233],
      [-5.824,-2.08,10.389],
      [-1.314,-6.043,10.279],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [8,5,3],
      [3,12,8],
      [13,3,2],
      [3,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.824,2.073],[1.325,6.031]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.11,0.72],[4.3,6.37,0.65],[7.38,9.45,0.65],[10.46,12.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.17,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-39-amsterdam",
  name: "Paul Schuitemahof 39",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000574/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
