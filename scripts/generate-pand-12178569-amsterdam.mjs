// Pand 12178569 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178569",
  origin: [121588.88,486208.59],
  groundHeight: 43.807,
  groundSamplePoints: [[-1.03,3.599],[-2.409,3.206],[0.349,3.992],[-1.318,4.609]],
  groundNapM: 0.817,
  parts: [
  {
    vertices: [
      [-3.419,1.527,-0.55],
      [2.097,3.1,-0.55],
      [3.442,-1.428,-0.55],
      [-2.087,-3.137,-0.55],
      [2.097,3.1,3.406],
      [-3.419,1.527,3.179],
      [3.442,-1.428,3.101],
      [-2.087,-3.137,2.864],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.098,3.087],[-3.418,1.515]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.53,0.613]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.086,-3.15],[3.442,-1.44]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.26,0.617]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.418,1.515],[-2.086,-3.15]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.527]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.442,-1.44],[2.098,3.087]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.511]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178569-amsterdam",
  name: "Pand 12178569 (Amsterdam)",
  description: "Pand 12178569 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
