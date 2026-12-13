// Pand 12182064 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182064",
  origin: [122146.27,487096.03],
  groundHeight: 45.064,
  groundSamplePoints: [[-1.325,1.939],[-0.767,2.319],[-1.883,1.56],[-1.916,2.807]],
  groundNapM: 2.074,
  parts: [
  {
    vertices: [
      [-1.68,0.051,-0.55],
      [0.551,1.568,-0.55],
      [1.676,-0.085,-0.55],
      [-0.556,-1.603,-0.55],
      [0.551,1.568,2.652],
      [-1.68,0.051,2.808],
      [1.676,-0.085,2.637],
      [-0.556,-1.603,2.794],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.55,1.582],[-1.681,0.064]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182064-amsterdam",
  name: "Pand 12182064 (Amsterdam)",
  description: "Pand 12182064 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
