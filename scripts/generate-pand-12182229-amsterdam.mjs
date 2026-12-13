// Pand 12182229 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182229",
  origin: [121772.97,486426.08],
  groundHeight: 43.451,
  groundSamplePoints: [[1.0,-3.317],[2.157,-2.976],[-0.157,-3.658],[1.297,-4.324]],
  groundNapM: 0.461,
  parts: [
  {
    vertices: [
      [1.659,2.718,-0.55],
      [2.935,-1.352,-0.55],
      [-1.695,-2.716,-0.55],
      [-2.923,1.322,-0.55],
      [-0.688,1.989,-0.55],
      [-0.688,1.989,3.213],
      [-2.923,1.322,3.21],
      [1.659,2.718,3.218],
      [-1.695,-2.716,3.059],
      [2.935,-1.352,3.065],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [3,6,4],
      [5,4,6],
      [4,5,0],
      [7,0,5],
      [8,2,1],
      [1,9,8],
      [8,3,2],
      [3,8,6],
      [0,7,9],
      [9,1,0],
      [6,8,5],
      [9,7,5],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.696,-2.704],[2.933,-1.34]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.4,0.524]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182229-amsterdam",
  name: "Pand 12182229 (Amsterdam)",
  description: "Pand 12182229 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
