// Peter Wotkehof 37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239024",
  origin: [128324.44,485701.82],
  groundHeight: 43.273,
  groundSamplePoints: [[-1.177,4.348],[4.461,-0.597]],
  groundNapM: 0.283,
  parts: [
  {
    vertices: [
      [-1.492,-5.352,-0.55],
      [-5.102,-2.188,-0.55],
      [1.486,5.335,-0.55],
      [5.092,2.168,-0.55],
      [-0.241,-3.923,-0.55],
      [-3.453,-0.304,-0.55],
      [-3.453,-0.304,10.159],
      [-3.453,-0.304,7.632],
      [-0.241,-3.923,7.459],
      [-0.241,-3.923,10.161],
      [5.092,2.168,10.317],
      [1.486,5.335,10.303],
      [-5.102,-2.188,7.76],
      [-1.492,-5.352,7.556],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [10,3,11],
      [7,5,1],
      [1,12,7],
      [13,1,0],
      [1,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.091,2.172],[1.485,5.339]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.66,0.72],[3.85,5.2,0.65],[6.21,7.55,0.65],[8.56,9.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.26,
    sill: false,
    ledge: 2.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-37-amsterdam",
  name: "Peter Wotkehof 37",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000555/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
