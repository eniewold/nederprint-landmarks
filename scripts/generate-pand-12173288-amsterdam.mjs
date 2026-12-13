// Pand 12173288 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173288",
  origin: [120788.37,488351.68],
  groundHeight: 43.747,
  groundSamplePoints: [[-0.536,2.337],[-1.924,2.016],[0.852,2.659],[-0.773,3.36]],
  groundNapM: 0.757,
  parts: [
  {
    vertices: [
      [-3.007,0.391,-0.55],
      [2.545,1.676,-0.55],
      [3.019,-0.368,-0.55],
      [-2.53,-1.666,-0.55],
      [2.545,1.676,2.602],
      [-3.007,0.391,2.585],
      [3.019,-0.368,2.641],
      [-2.53,-1.666,2.624],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.545,1.665],[-3.008,0.379]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.92,0.61]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.53,-1.678],[3.019,-0.379]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.94,0.61]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173288-amsterdam",
  name: "Pand 12173288 (Amsterdam)",
  description: "Pand 12173288 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
