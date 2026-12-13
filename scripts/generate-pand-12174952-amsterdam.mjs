// Pand 12174952 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174952",
  origin: [120707.0,486871.72],
  groundHeight: 43.361,
  groundSamplePoints: [[-0.188,-2.529],[0.851,-2.61],[-1.227,-2.447],[-0.27,-3.576]],
  groundNapM: 0.371,
  parts: [
  {
    vertices: [
      [1.997,-1.362,-0.55],
      [-2.159,-1.035,-0.55],
      [-1.986,1.337,-0.55],
      [2.17,1.012,-0.55],
      [-2.159,-1.035,2.994],
      [1.997,-1.362,2.754],
      [2.17,1.012,2.72],
      [-1.986,1.337,2.96],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.16,-1.02],[1.996,-1.346]],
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
    line: [[2.17,1.027],[-1.987,1.353]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174952-amsterdam",
  name: "Pand 12174952 (Amsterdam)",
  description: "Pand 12174952 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
