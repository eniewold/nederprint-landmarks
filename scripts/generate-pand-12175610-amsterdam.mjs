// Pand 12175610 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175610",
  origin: [121130.15,488998.94],
  groundHeight: 44.779,
  groundSamplePoints: [[-0.325,3.563],[-1.42,3.465],[0.77,3.661],[-0.419,4.609]],
  groundNapM: 1.789,
  parts: [
  {
    vertices: [
      [-2.395,2.026,-0.55],
      [1.985,2.418,-0.55],
      [2.383,-2.014,-0.55],
      [-1.981,-2.418,-0.55],
      [2.383,-2.014,3.068],
      [1.985,2.418,3.075],
      [-1.981,-2.418,3.073],
      [-2.395,2.026,3.081],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,4],
      [4,2,1],
      [4,3,2],
      [3,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.985,2.415],[-2.394,2.022]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.4,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.98,-2.421],[2.383,-2.017]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.383,-2.017],[1.985,2.415]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.394,2.022],[-1.98,-2.421]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175610-amsterdam",
  name: "Pand 12175610 (Amsterdam)",
  description: "Pand 12175610 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
