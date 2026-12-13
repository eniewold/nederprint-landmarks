// Pand 12175307 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175307",
  origin: [121272.02,487085.2],
  groundHeight: 44.185,
  groundSamplePoints: [[-1.014,-2.094],[-1.072,-3.142],[-0.205,-2.139],[-0.263,-3.187]],
  groundNapM: 1.195,
  parts: [
  {
    vertices: [
      [-1.663,0.857,-0.55],
      [1.907,0.66,-0.55],
      [1.486,-0.892,-0.55],
      [-1.751,-0.712,-0.55],
      [1.907,0.66,3.647],
      [-1.663,0.857,7.129],
      [1.486,-0.892,4.214],
      [-1.751,-0.712,7.372],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.909,0.67],[-1.661,0.868]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.86,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175307-amsterdam",
  name: "Pand 12175307 (Amsterdam)",
  description: "Pand 12175307 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
