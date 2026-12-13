// Pand 12176916 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176916",
  origin: [120954.53,488828.73],
  groundHeight: 44.729,
  groundSamplePoints: [[-0.413,-3.268],[0.172,-3.309],[-0.998,-3.228],[-0.485,-4.316]],
  groundNapM: 1.739,
  parts: [
  {
    vertices: [
      [0.851,-2.0,-0.55],
      [-1.49,-1.838,-0.55],
      [-1.219,0.938,-0.55],
      [0.095,0.848,-0.55],
      [0.257,2.828,-0.55],
      [1.238,2.762,-0.55],
      [-1.49,-1.838,2.367],
      [0.851,-2.0,2.659],
      [0.257,2.828,2.485],
      [0.095,0.848,2.507],
      [1.238,2.762,2.608],
      [-1.219,0.938,2.343],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,0],
      [7,0,10],
      [2,11,3],
      [9,3,11],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.491,-1.841],[0.85,-2.002]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176916-amsterdam",
  name: "Pand 12176916 (Amsterdam)",
  description: "Pand 12176916 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
