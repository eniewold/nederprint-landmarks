// Pand 12178905 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178905",
  origin: [121668.57,486897.62],
  groundHeight: 43.818,
  groundSamplePoints: [[3.049,-1.721],[2.3,-3.021],[3.798,-0.421],[3.959,-2.245]],
  groundNapM: 0.828,
  parts: [
  {
    vertices: [
      [-3.37,-1.541,-0.55],
      [-0.374,3.653,-0.55],
      [1.915,2.372,-0.55],
      [0.055,-3.463,-0.55],
      [-0.374,3.653,2.432],
      [-3.37,-1.541,2.489],
      [1.915,2.372,2.394],
      [0.055,-3.463,2.431],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.055,-3.463],[1.915,2.372]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.73,0.642]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178905-amsterdam",
  name: "Pand 12178905 (Amsterdam)",
  description: "Pand 12178905 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
