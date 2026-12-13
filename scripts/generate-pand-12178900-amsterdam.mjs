// Pand 12178900 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178900",
  origin: [121689.56,486937.03],
  groundHeight: 43.847,
  groundSamplePoints: [[1.091,2.079],[0.507,2.383],[1.674,1.774],[1.576,3.01]],
  groundNapM: 0.857,
  parts: [
  {
    vertices: [
      [-0.7,1.49,-0.55],
      [1.634,0.272,-0.55],
      [0.707,-1.5,-0.55],
      [-1.635,-0.277,-0.55],
      [1.634,0.272,2.805],
      [-0.7,1.49,2.814],
      [0.707,-1.5,2.922],
      [-1.635,-0.277,2.932],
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
    line: [[1.633,0.273],[-0.701,1.491]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.16,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178900-amsterdam",
  name: "Pand 12178900 (Amsterdam)",
  description: "Pand 12178900 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
