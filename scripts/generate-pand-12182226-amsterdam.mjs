// Pand 12182226 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182226",
  origin: [121803.99,486439.91],
  groundHeight: 43.732,
  groundSamplePoints: [[-1.05,3.26],[-2.876,2.693],[0.776,3.827],[-1.361,4.263]],
  groundNapM: 0.742,
  parts: [
  {
    vertices: [
      [4.266,-0.897,-0.55],
      [-3.012,-3.099,-0.55],
      [-4.3,0.825,-0.55],
      [3.004,3.094,-0.55],
      [-3.012,-3.099,3.216],
      [4.266,-0.897,3.246],
      [3.004,3.094,3.217],
      [-4.3,0.825,3.187],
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
    line: [[3.003,3.105],[-4.302,0.836]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.52,0.583]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.264,-0.886],[3.003,3.105]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.54,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182226-amsterdam",
  name: "Pand 12182226 (Amsterdam)",
  description: "Pand 12182226 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
