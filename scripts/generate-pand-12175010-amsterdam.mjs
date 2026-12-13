// Pand 12175010 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175010",
  origin: [121176.1,486227.92],
  groundHeight: 43.741,
  groundSamplePoints: [[-0.805,-3.611],[0.205,-3.836],[-1.815,-3.386],[-1.033,-4.636]],
  groundNapM: 0.751,
  parts: [
  {
    vertices: [
      [1.508,-2.73,-0.55],
      [-2.53,-1.833,-0.55],
      [-1.511,2.753,-0.55],
      [2.528,1.856,-0.55],
      [-2.53,-1.833,3.719],
      [1.508,-2.73,3.625],
      [2.528,1.856,3.657],
      [-1.511,2.753,3.752],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.531,-1.844],[1.508,-2.743]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175010-amsterdam",
  name: "Pand 12175010 (Amsterdam)",
  description: "Pand 12175010 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
