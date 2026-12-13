// Pand 12175777 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175777",
  origin: [121106.1,488574.91],
  groundHeight: 44.647,
  groundSamplePoints: [[3.193,-0.271],[3.126,-1.053],[3.259,0.511],[4.239,-0.36]],
  groundNapM: 1.657,
  parts: [
  {
    vertices: [
      [1.978,1.399,-0.55],
      [1.711,-1.729,-0.55],
      [-1.977,-1.421,-0.55],
      [-1.709,1.714,-0.55],
      [1.711,-1.729,2.842],
      [1.978,1.399,2.838],
      [-1.709,1.714,2.658],
      [-1.977,-1.421,2.662],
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
    line: [[1.714,-1.72],[1.981,1.408]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.981,1.408],[-1.706,1.722]],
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
  {
    line: [[-1.706,1.722],[-1.973,-1.412]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.0,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175777-amsterdam",
  name: "Pand 12175777 (Amsterdam)",
  description: "Pand 12175777 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
