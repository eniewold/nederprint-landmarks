// Pand 12174797 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174797",
  origin: [120411.07,487811.13],
  groundHeight: 43.655,
  groundSamplePoints: [[-0.818,2.259],[-1.757,1.919],[0.121,2.6],[-1.176,3.246]],
  groundNapM: 0.665,
  parts: [
  {
    vertices: [
      [1.523,1.66,-0.55],
      [2.238,-0.312,-0.55],
      [-1.517,-1.674,-0.55],
      [-2.232,0.298,-0.55],
      [-1.517,-1.674,2.425],
      [2.238,-0.312,2.474],
      [-2.232,0.298,2.462],
      [1.523,1.66,2.51],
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
    line: [[1.52,1.671],[-2.236,0.309]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.521,-1.663],[2.235,-0.301]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174797-amsterdam",
  name: "Pand 12174797 (Amsterdam)",
  description: "Pand 12174797 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
