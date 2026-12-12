// Peter Wotkehof 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239020",
  origin: [128302.2,485721.31],
  groundHeight: 43.298,
  groundSamplePoints: [[-1.171,4.349],[4.47,-0.594]],
  groundNapM: 0.308,
  parts: [
  {
    vertices: [
      [-1.489,-5.35,-0.55],
      [-5.097,-2.184,-0.55],
      [1.493,5.334,-0.55],
      [5.103,2.171,-0.55],
      [0.001,-3.65,-0.55],
      [-3.762,-0.661,-0.55],
      [-3.762,-0.661,10.143],
      [-3.762,-0.661,7.357],
      [0.001,-3.65,7.567],
      [0.001,-3.65,10.151],
      [-1.489,-5.35,7.572],
      [1.493,5.334,10.284],
      [5.103,2.171,10.288],
      [-5.097,-2.184,7.361],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,7,8],
      [8,9,6],
      [4,8,0],
      [10,0,8],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [12,3,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [7,5,1],
      [1,13,7],
      [13,1,0],
      [0,10,13],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.103,2.176],[1.492,5.339]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.75,2.59,0.72],[3.85,5.19,0.65],[6.2,7.53,0.65],[8.54,9.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.24,
    sill: false,
    ledge: 2.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-29-amsterdam",
  name: "Peter Wotkehof 29",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000552/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
