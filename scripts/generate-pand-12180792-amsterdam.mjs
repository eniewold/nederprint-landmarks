// Pand 12180792 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180792",
  origin: [123490.19,487374.27],
  groundHeight: 44.238,
  groundSamplePoints: [[-2.111,2.153],[-2.778,1.499],[-1.443,2.808],[-2.846,2.903]],
  groundNapM: 1.248,
  parts: [
  {
    vertices: [
      [-2.5,-0.11,-0.55],
      [0.17,2.51,-0.55],
      [2.493,0.131,-0.55],
      [-0.181,-2.49,-0.55],
      [0.17,2.51,3.038],
      [-2.5,-0.11,3.052],
      [2.493,0.131,3.013],
      [-0.181,-2.49,3.027],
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
    line: [[0.17,2.499],[-2.501,-0.12]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.36,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.181,-2.501],[2.492,0.121]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.34,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.492,0.121],[0.17,2.499]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.34,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.501,-0.12],[-0.181,-2.501]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.35,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180792-amsterdam",
  name: "Pand 12180792 (Amsterdam)",
  description: "Pand 12180792 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
