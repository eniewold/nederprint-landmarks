// Pand 12182941 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182941",
  origin: [121800.32,486217.75],
  groundHeight: 44.016,
  groundSamplePoints: [[3.309,0.92],[3.603,-0.168],[3.015,2.008],[4.322,1.194]],
  groundNapM: 1.026,
  parts: [
  {
    vertices: [
      [-2.604,1.57,-0.55],
      [1.419,2.744,-0.55],
      [2.594,-1.607,-0.55],
      [-1.451,-2.7,-0.55],
      [1.419,2.744,4.773],
      [-2.604,1.57,4.893],
      [2.594,-1.607,4.741],
      [-1.451,-2.7,4.861],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[2.593,-1.608],[1.418,2.744]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.08,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.451,-2.7],[2.593,-1.608]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.604,1.569],[-1.451,-2.7]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.18,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.418,2.744],[-2.604,1.569]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.12,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182941-amsterdam",
  name: "Pand 12182941 (Amsterdam)",
  description: "Pand 12182941 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
