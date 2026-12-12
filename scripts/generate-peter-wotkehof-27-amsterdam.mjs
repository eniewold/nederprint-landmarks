// Peter Wotkehof 27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239019",
  origin: [128298.59,485724.47],
  groundHeight: 43.176,
  groundSamplePoints: [[-1.17,4.353],[4.47,-0.59]],
  groundNapM: 0.186,
  parts: [
  {
    vertices: [
      [-1.487,-5.344,-0.55],
      [-5.095,-2.18,-0.55],
      [1.493,5.338,-0.55],
      [5.103,2.174,-0.55],
      [0.187,-3.435,-0.55],
      [-4.335,-1.313,-0.55],
      [-3.016,-0.761,10.289],
      [-3.016,-0.761,7.527],
      [0.187,-3.435,7.577],
      [0.187,-3.435,10.297],
      [5.103,2.174,10.437],
      [1.493,5.338,10.43],
      [-4.335,-1.313,7.518],
      [-4.335,-1.313,10.264],
      [-5.095,-2.18,7.517],
      [-1.487,-5.344,7.575],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,7,8],
      [8,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [12,2,5],
      [12,13,11],
      [2,12,11],
      [13,12,7],
      [7,6,13],
      [14,5,1],
      [5,14,12],
      [2,11,3],
      [10,3,11],
      [14,1,0],
      [0,15,14],
      [4,8,15],
      [15,0,4],
      [6,9,10],
      [11,13,6],
      [6,10,11],
      [12,14,15],
      [8,7,15],
      [12,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.102,2.179],[1.492,5.342]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.59,0.65],[7.6,9.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.39,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-27-amsterdam",
  name: "Peter Wotkehof 27",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000552/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
