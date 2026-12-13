// Pand 12182223 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182223",
  origin: [121796.78,486437.69],
  groundHeight: 43.663,
  groundSamplePoints: [[-1.03,3.246],[0.739,3.796],[-2.799,2.697],[-1.342,4.249]],
  groundNapM: 0.673,
  parts: [
  {
    vertices: [
      [4.198,-0.879,-0.55],
      [-2.95,-3.043,-0.55],
      [-4.166,0.846,-0.55],
      [2.91,3.045,-0.55],
      [-2.95,-3.043,3.203],
      [4.198,-0.879,3.26],
      [2.91,3.045,3.247],
      [-4.166,0.846,3.19],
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
    line: [[2.908,3.056],[-4.168,0.858]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.52,0.568]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.168,0.858],[-2.952,-3.031]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.52,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182223-amsterdam",
  name: "Pand 12182223 (Amsterdam)",
  description: "Pand 12182223 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
