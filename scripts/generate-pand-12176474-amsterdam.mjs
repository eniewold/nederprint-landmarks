// Pand 12176474 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176474",
  origin: [120903.97,486662.37],
  groundHeight: 43.752,
  groundSamplePoints: [[-2.316,-2.527],[-1.307,-3.454],[-3.326,-1.6],[-3.026,-3.301]],
  groundNapM: 0.762,
  parts: [
  {
    vertices: [
      [-3.424,0.306,-0.55],
      [-0.551,3.314,-0.55],
      [3.394,-0.24,-0.55],
      [0.847,-3.1,-0.55],
      [0.615,-3.401,-0.55],
      [-0.551,3.314,3.969],
      [-3.424,0.306,3.947],
      [0.615,-3.401,3.921],
      [0.847,-3.1,3.923],
      [3.394,-0.24,3.943],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [7,0,4],
      [0,7,6],
      [3,8,7],
      [7,4,3],
      [2,9,8],
      [8,3,2],
      [1,5,9],
      [9,2,1],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.423,0.321],[0.616,-3.386]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.592]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.395,-0.224],[-0.55,3.329]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.27,0.576]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176474-amsterdam",
  name: "Pand 12176474 (Amsterdam)",
  description: "Pand 12176474 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
