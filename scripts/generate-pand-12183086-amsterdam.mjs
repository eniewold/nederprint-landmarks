// Pand 12183086 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183086",
  origin: [122205.82,486223.54],
  groundHeight: 43.617,
  groundSamplePoints: [[-0.791,2.701],[-2.832,2.103],[1.251,3.299],[-1.086,3.708]],
  groundNapM: 0.627,
  parts: [
  {
    vertices: [
      [4.492,-0.209,-0.55],
      [-3.651,-2.601,-0.55],
      [-4.496,0.211,-0.55],
      [3.67,2.604,-0.55],
      [-3.651,-2.601,2.904],
      [4.492,-0.209,2.921],
      [3.67,2.604,2.904],
      [-4.496,0.211,2.887],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.672,2.601],[-4.494,0.209]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.21,0.507]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.648,-2.604],[4.494,-0.211]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.23,0.506]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12183086-amsterdam",
  name: "Pand 12183086 (Amsterdam)",
  description: "Pand 12183086 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
