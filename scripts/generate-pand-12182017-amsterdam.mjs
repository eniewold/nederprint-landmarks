// Pand 12182017 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182017",
  origin: [122179.7,486168.38],
  groundHeight: 43.992,
  groundSamplePoints: [[-2.262,-0.66],[-2.057,-1.372],[-2.468,0.053],[-3.271,-0.95]],
  groundNapM: 1.002,
  parts: [
  {
    vertices: [
      [-1.379,1.143,-0.55],
      [0.555,1.714,-0.55],
      [1.388,-1.114,-0.55],
      [-0.556,-1.708,-0.55],
      [0.555,1.714,2.427],
      [-1.379,1.143,2.412],
      [1.388,-1.114,2.382],
      [-0.556,-1.708,2.367],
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
    line: [[0.557,1.712],[-1.376,1.14]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182017-amsterdam",
  name: "Pand 12182017 (Amsterdam)",
  description: "Pand 12182017 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
