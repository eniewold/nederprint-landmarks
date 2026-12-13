// Pand 12181968 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181968",
  origin: [122086.38,486363.3],
  groundHeight: 43.849,
  groundSamplePoints: [[-0.874,2.883],[0.501,3.3],[-2.249,2.467],[-1.179,3.888]],
  groundNapM: 0.859,
  parts: [
  {
    vertices: [
      [-3.234,0.758,-0.55],
      [2.268,2.426,-0.55],
      [3.231,-0.759,-0.55],
      [-2.269,-2.427,-0.55],
      [2.268,2.426,3.401],
      [-3.234,0.758,3.467],
      [3.231,-0.759,3.405],
      [-2.269,-2.427,3.471],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.268,2.425],[-3.233,0.758]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.73,0.614]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.268,-2.427],[3.232,-0.759]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.74,0.614]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181968-amsterdam",
  name: "Pand 12181968 (Amsterdam)",
  description: "Pand 12181968 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
