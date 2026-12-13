// Pand 12181353 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181353",
  origin: [122517.82,486608.47],
  groundHeight: 43.752,
  groundSamplePoints: [[2.732,-1.568],[3.186,-0.778],[2.278,-2.358],[3.643,-2.091]],
  groundNapM: 0.762,
  parts: [
  {
    vertices: [
      [0.654,-2.461,-0.55],
      [-2.476,-0.663,-0.55],
      [-0.661,2.496,-0.55],
      [2.469,0.699,-0.55],
      [-2.476,-0.663,2.888],
      [0.654,-2.461,2.846],
      [2.469,0.699,2.879],
      [-0.661,2.496,2.921],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.654,-2.476],[2.469,0.684]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.18,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.469,0.684],[-0.661,2.482]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.21,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.476,-0.678],[0.654,-2.476]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.18,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181353-amsterdam",
  name: "Pand 12181353 (Amsterdam)",
  description: "Pand 12181353 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
