// Pand 12177401 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177401",
  origin: [120917.02,486374.89],
  groundHeight: 43.96,
  groundSamplePoints: [[-2.754,-2.518],[-3.384,-1.831],[-2.124,-3.205],[-3.528,-3.228]],
  groundNapM: 0.97,
  parts: [
  {
    vertices: [
      [0.481,2.973,-0.55],
      [3.015,0.211,-0.55],
      [-0.499,-2.985,-0.55],
      [-3.02,-0.239,-0.55],
      [3.015,0.211,3.225],
      [0.481,2.973,3.158],
      [-0.499,-2.985,3.187],
      [-3.02,-0.239,3.12],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[-3.019,-0.232],[-0.499,-2.979]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.46,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.482,2.979],[-3.019,-0.232]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.46,0.514]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177401-amsterdam",
  name: "Pand 12177401 (Amsterdam)",
  description: "Pand 12177401 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
