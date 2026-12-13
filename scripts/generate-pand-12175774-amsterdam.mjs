// Pand 12175774 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175774",
  origin: [121116.65,488580.22],
  groundHeight: 44.646,
  groundSamplePoints: [[-0.259,-3.187],[0.793,-3.273],[-1.311,-3.101],[-0.344,-4.234]],
  groundNapM: 1.656,
  parts: [
  {
    vertices: [
      [2.252,1.667,-0.55],
      [1.952,-2.022,-0.55],
      [-2.256,-1.678,-0.55],
      [-1.943,2.007,-0.55],
      [1.952,-2.022,2.834],
      [2.252,1.667,2.662],
      [-1.943,2.007,2.637],
      [-2.256,-1.678,2.809],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.253,-1.67],[1.954,-2.013]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.12,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.254,1.675],[-1.941,2.016]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.954,-2.013],[2.254,1.675]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175774-amsterdam",
  name: "Pand 12175774 (Amsterdam)",
  description: "Pand 12175774 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
