// Dam 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179138",
  origin: [121423.07,487296.31],
  groundHeight: 45.007,
  groundSamplePoints: [[-1.474,-3.248],[-0.019,-4.191],[-2.929,-2.306],[-2.045,-4.129]],
  groundNapM: 2.017,
  parts: [
  {
    vertices: [
      [-3.653,-0.242,-0.55],
      [-4.015,1.107,-0.55],
      [-2.603,3.889,-0.55],
      [-2.455,3.814,-0.55],
      [-2.379,3.965,-0.55],
      [4.455,-0.322,-0.55],
      [2.166,-4.011,-0.55],
      [-2.455,3.814,16.831],
      [-2.603,3.889,16.835],
      [-2.379,3.965,16.81],
      [-4.015,1.107,17.233],
      [-3.653,-0.242,17.344],
      [2.166,-4.011,17.278],
      [4.455,-0.322,16.718],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,0],
      [1,3,0],
      [3,5,0],
      [2,8,7],
      [7,3,2],
      [9,4,3],
      [3,7,9],
      [10,1,0],
      [0,11,10],
      [8,2,1],
      [1,10,8],
      [12,0,6],
      [0,12,11],
      [5,13,6],
      [12,6,13],
      [4,9,13],
      [13,5,4],
      [11,12,13],
      [8,10,7],
      [13,9,7],
      [11,7,10],
      [13,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.375,3.977],[-4.011,1.119]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.71,0.72],[4.79,6.97,0.58],[7.87,10.06,0.58],[10.96,13.14,0.58],[14.04,16.23,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.87,
    sill: true,
    ledge: 4.23,
  },
  {
    line: [[-3.65,-0.23],[2.17,-4.0]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.79,0.534],[4.87,7.12,0.534],[8.02,10.27,0.534],[11.17,13.42,0.534],[14.32,16.57,0.534]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "dam-15-amsterdam",
  name: "Dam 15 (Amsterdam)",
  description: "Dam 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003186?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
