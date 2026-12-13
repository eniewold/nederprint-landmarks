// Pand 12178877 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178877",
  origin: [121747.34,486268.2],
  groundHeight: 44.295,
  groundSamplePoints: [[-0.91,3.119],[0.132,3.4],[-1.953,2.838],[-1.183,4.133]],
  groundNapM: 1.305,
  parts: [
  {
    vertices: [
      [2.65,-1.257,-0.55],
      [-1.511,-2.376,-0.55],
      [-2.643,1.255,-0.55],
      [1.527,2.378,-0.55],
      [-1.511,-2.376,3.424],
      [2.65,-1.257,3.485],
      [1.527,2.378,3.457],
      [-2.643,1.255,3.396],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.526,2.377],[-2.644,1.254]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.649,-1.257],[1.526,2.377]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.78,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.511,-2.377],[2.649,-1.257]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.76,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.644,1.254],[-1.511,-2.377]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178877-amsterdam",
  name: "Pand 12178877 (Amsterdam)",
  description: "Pand 12178877 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
