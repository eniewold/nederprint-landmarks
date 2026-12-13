// Pand 12253596 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253596",
  origin: [121914.69,486094.41],
  groundHeight: 43.747,
  groundSamplePoints: [[0.731,-2.444],[-0.34,-2.767],[1.802,-2.121],[1.034,-3.449]],
  groundNapM: 0.757,
  parts: [
  {
    vertices: [
      [-2.472,0.508,-0.55],
      [1.804,1.798,-0.55],
      [2.482,-0.505,-0.55],
      [-1.8,-1.795,-0.55],
      [1.804,1.798,2.865],
      [-2.472,0.508,2.879],
      [2.482,-0.505,2.794],
      [-1.8,-1.795,2.809],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.8,-1.797],[2.483,-0.506]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12253596-amsterdam",
  name: "Pand 12253596 (Amsterdam)",
  description: "Pand 12253596 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
