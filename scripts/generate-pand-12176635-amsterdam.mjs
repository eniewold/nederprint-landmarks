// Pand 12176635 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176635",
  origin: [120884.05,488537.84],
  groundHeight: 45.04,
  groundSamplePoints: [[-2.205,-2.465],[-1.536,-3.071],[-2.875,-1.86],[-2.91,-3.244]],
  groundNapM: 2.05,
  parts: [
  {
    vertices: [
      [0.038,-2.673,-0.55],
      [-2.639,-0.249,-0.55],
      [-0.06,2.728,-0.55],
      [2.649,0.172,-0.55],
      [-2.639,-0.249,2.769],
      [0.038,-2.673,2.629],
      [2.649,0.172,2.62],
      [-0.06,2.728,2.765],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.638,-0.253],[0.039,-2.676]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.98,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.039,-2.676],[2.65,0.169]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.96,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176635-amsterdam",
  name: "Pand 12176635 (Amsterdam)",
  description: "Pand 12176635 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
