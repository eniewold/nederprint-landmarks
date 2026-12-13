// Haarlemmerdijk 107 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176632",
  origin: [120870.23,488473.26],
  groundHeight: 44.874,
  groundSamplePoints: [[2.34,2.438],[1.47,3.246],[3.209,1.631],[3.054,3.208]],
  groundNapM: 1.884,
  parts: [
  {
    vertices: [
      [-3.216,-0.052,-0.55],
      [-0.318,3.067,-0.55],
      [3.16,-0.162,-0.55],
      [0.522,-3.003,-0.55],
      [-1.424,-1.196,-0.55],
      [-1.685,-1.475,-0.55],
      [-0.318,3.067,7.301],
      [-3.216,-0.052,6.011],
      [-1.685,-1.475,5.971],
      [-1.424,-1.196,6.086],
      [0.522,-3.003,6.035],
      [3.16,-0.162,7.21],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [7,1,0],
      [1,7,6],
      [8,0,5],
      [0,8,7],
      [4,9,8],
      [8,5,4],
      [10,4,3],
      [4,10,9],
      [2,11,10],
      [10,3,2],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.16,-0.166],[-0.318,3.064]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.8,0.514],[4.88,6.47,0.514]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.11,
    sill: true,
    ledge: 4.32,
  },
  {
    line: [[0.521,-3.007],[3.16,-0.166]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.27,0.72],[4.35,5.63,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-107-amsterdam",
  name: "Haarlemmerdijk 107 (Amsterdam)",
  description: "Haarlemmerdijk 107 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
