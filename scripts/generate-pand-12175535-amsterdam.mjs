// Pand 12175535 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175535",
  origin: [121109.98,488646.36],
  groundHeight: 44.387,
  groundSamplePoints: [[3.183,-0.274],[3.14,-0.778],[3.227,0.23],[4.23,-0.365]],
  groundNapM: 1.397,
  parts: [
  {
    vertices: [
      [1.749,-1.176,-0.55],
      [-1.938,-0.855,-0.55],
      [-1.762,1.162,-0.55],
      [1.923,0.841,-0.55],
      [0.829,0.937,-0.55],
      [0.538,-1.07,-0.55],
      [0.538,-1.07,2.903],
      [1.749,-1.176,2.185],
      [-1.762,1.162,2.395],
      [-1.938,-0.855,2.437],
      [1.923,0.841,2.233],
      [0.829,0.937,2.882],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [7,5,0],
      [5,7,6],
      [8,2,1],
      [1,9,8],
      [9,1,5],
      [5,6,9],
      [3,10,7],
      [7,0,3],
      [4,11,10],
      [10,3,4],
      [2,8,4],
      [11,4,8],
      [6,7,11],
      [10,11,7],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.751,-1.166],[1.926,0.851]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.935,-0.846],[1.751,-1.166]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175535-amsterdam",
  name: "Pand 12175535 (Amsterdam)",
  description: "Pand 12175535 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
