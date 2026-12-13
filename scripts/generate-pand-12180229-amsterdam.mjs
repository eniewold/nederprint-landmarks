// Pand 12180229 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180229",
  origin: [121496.58,485741.52],
  groundHeight: 43.941,
  groundSamplePoints: [[-2.91,0.293],[-2.967,-0.273],[-2.853,0.859],[-3.955,0.398]],
  groundNapM: 0.951,
  parts: [
  {
    vertices: [
      [1.452,-1.288,-0.55],
      [-1.681,-0.971,-0.55],
      [-1.453,1.292,-0.55],
      [1.681,0.975,-0.55],
      [0.041,1.141,-0.55],
      [-0.155,-1.125,-0.55],
      [1.681,0.975,2.299],
      [0.041,1.141,3.009],
      [-1.681,-0.971,2.228],
      [-0.155,-1.125,2.923],
      [1.452,-1.288,2.227],
      [-1.453,1.292,2.33],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.453,1.289],[-1.681,-0.974]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.681,-0.974],[1.452,-1.29]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.68,0.973],[-1.453,1.289]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180229-amsterdam",
  name: "Pand 12180229 (Amsterdam)",
  description: "Pand 12180229 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
