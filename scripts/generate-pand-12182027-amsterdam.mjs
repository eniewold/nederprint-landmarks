// Pand 12182027 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182027",
  origin: [122184.31,486166.71],
  groundHeight: 44.018,
  groundSamplePoints: [[0.818,-2.699],[1.277,-2.554],[0.358,-2.843],[1.133,-3.7]],
  groundNapM: 1.028,
  parts: [
  {
    vertices: [
      [-1.326,1.137,-0.55],
      [0.511,1.699,-0.55],
      [1.328,-1.12,-0.55],
      [-0.508,-1.697,-0.55],
      [0.511,1.699,2.417],
      [-1.326,1.137,2.404],
      [1.328,-1.12,2.41],
      [-0.508,-1.697,2.397],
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
    line: [[-1.323,1.135],[-0.506,-1.7]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.72,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182027-amsterdam",
  name: "Pand 12182027 (Amsterdam)",
  description: "Pand 12182027 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
