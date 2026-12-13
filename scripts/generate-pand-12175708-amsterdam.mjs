// Pand 12175708 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175708",
  origin: [121107.68,488620.48],
  groundHeight: 44.386,
  groundSamplePoints: [[3.186,-0.285],[3.244,0.373],[3.127,-0.943],[4.232,-0.378]],
  groundNapM: 1.396,
  parts: [
  {
    vertices: [
      [-1.731,1.467,-0.55],
      [1.955,1.141,-0.55],
      [1.722,-1.492,-0.55],
      [-1.965,-1.165,-0.55],
      [1.955,1.141,2.758],
      [-1.731,1.467,2.518],
      [1.722,-1.492,2.598],
      [-1.965,-1.165,2.359],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.724,-1.482],[1.958,1.151]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.958,1.151],[-1.728,1.477]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175708-amsterdam",
  name: "Pand 12175708 (Amsterdam)",
  description: "Pand 12175708 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
