// Pand 12182887 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182887",
  origin: [121960.05,485805.12],
  groundHeight: 43.453,
  groundSamplePoints: [[-2.899,-0.88],[-3.226,0.203],[-2.571,-1.962],[-3.904,-1.184]],
  groundNapM: 0.463,
  parts: [
  {
    vertices: [
      [-0.704,-2.591,-0.55],
      [-0.723,-2.529,-0.55],
      [-0.986,-2.551,-0.55],
      [-2.263,1.666,-0.55],
      [0.942,2.636,-0.55],
      [2.252,-1.695,-0.55],
      [2.252,-1.695,2.825],
      [0.942,2.636,2.849],
      [-2.263,1.666,3.29],
      [-0.986,-2.551,3.267],
      [-0.723,-2.529,3.232],
      [-0.704,-2.591,3.232],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [10,2,1],
      [2,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.262,1.677],[-0.951,-2.654]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.56,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.253,-1.684],[0.942,2.647]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.942,2.647],[-2.262,1.677]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.951,-2.654],[2.253,-1.684]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.25,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182887-amsterdam",
  name: "Pand 12182887 (Amsterdam)",
  description: "Pand 12182887 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
