// Pand 12178766 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178766",
  origin: [121623.27,486376.43],
  groundHeight: 43.751,
  groundSamplePoints: [[0.824,-2.929],[-2.708,-3.995],[4.356,-1.863],[1.127,-3.934]],
  groundNapM: 0.761,
  parts: [
  {
    vertices: [
      [-7.582,-0.596,-0.55],
      [5.547,3.524,-0.55],
      [6.071,0.065,-0.55],
      [-6.629,-3.768,-0.55],
      [6.071,0.065,3.763],
      [5.547,3.524,2.995],
      [-6.629,-3.768,3.643],
      [-7.582,-0.596,2.904],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.071,0.065],[5.547,3.524]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.49,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-7.582,-0.596],[-6.629,-3.768]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.41,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178766-amsterdam",
  name: "Pand 12178766 (Amsterdam)",
  description: "Pand 12178766 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
