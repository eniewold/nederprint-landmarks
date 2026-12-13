// Pand 12174197 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174197",
  origin: [120277.46,487126.53],
  groundHeight: 43.728,
  groundSamplePoints: [[1.237,-2.991],[-0.147,-3.564],[2.62,-2.418],[1.638,-3.961]],
  groundNapM: 0.738,
  parts: [
  {
    vertices: [
      [2.044,2.888,-0.55],
      [3.488,-0.611,-0.55],
      [-2.046,-2.902,-0.55],
      [-3.49,0.595,-0.55],
      [-2.046,-2.902,3.006],
      [3.488,-0.611,3.011],
      [-3.49,0.595,3.075],
      [2.044,2.888,3.08],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.047,-2.89],[3.487,-0.598]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.34,0.632]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174197-amsterdam",
  name: "Pand 12174197 (Amsterdam)",
  description: "Pand 12174197 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
