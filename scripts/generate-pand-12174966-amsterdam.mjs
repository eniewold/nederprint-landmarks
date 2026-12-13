// Pand 12174966 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174966",
  origin: [120694.85,487697.82],
  groundHeight: 43.129,
  groundSamplePoints: [[-0.855,2.43],[-1.918,2.056],[0.209,2.803],[-1.203,3.421]],
  groundNapM: 0.139,
  parts: [
  {
    vertices: [
      [2.5362,-0.4135,-0.55],
      [-1.7208,-1.8985,-0.55],
      [-2.5348,0.4165,-0.55],
      [1.7212,1.9095,-0.55],
      [-1.7208,-1.8985,5.068],
      [2.5362,-0.4135,3.248],
      [1.7212,1.9095,0.4506],
      [1.8352,1.5845,0.6417],
      [-2.5348,0.4165,1.1104],
      [0.4842,1.4755,0.6417],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,7],
      [0,7,5],
      [8,2,1],
      [1,4,8],
      [8,9,2],
      [6,3,9],
      [8,5,9],
      [8,4,5],
      [6,9,7],
      [7,9,5],
      [7,0,3],
      [3,2,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.722,-1.906],[2.536,-0.421]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.56,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174966-amsterdam",
  name: "Pand 12174966 (Amsterdam)",
  description: "Pand 12174966 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
