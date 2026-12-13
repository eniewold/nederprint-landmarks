// Pand 12182185 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182185",
  origin: [122100.06,486301.16],
  groundHeight: 43.655,
  groundSamplePoints: [[0.965,-3.208],[-0.609,-3.684],[2.539,-2.733],[1.269,-4.213]],
  groundNapM: 0.665,
  parts: [
  {
    vertices: [
      [3.72,-0.962,-0.55],
      [-2.577,-2.865,-0.55],
      [-2.815,-1.927,-0.55],
      [-3.72,0.976,-0.55],
      [0.608,2.297,-0.55],
      [2.548,2.836,-0.55],
      [-2.577,-2.865,2.63],
      [3.72,-0.962,2.627],
      [-2.815,-1.927,2.855],
      [0.608,2.297,3.563],
      [-3.72,0.976,3.563],
      [2.548,2.836,3.551],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,0],
      [0,2,4],
      [7,1,0],
      [1,7,6],
      [6,2,1],
      [2,6,8],
      [3,10,9],
      [9,4,3],
      [8,3,2],
      [3,8,10],
      [4,9,11],
      [11,5,4],
      [5,11,7],
      [7,0,5],
      [8,6,7],
      [9,10,8],
      [7,11,9],
      [9,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.574,-2.867],[3.723,-0.965]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.07,0.67]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.552,2.834],[-3.716,0.974]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.668]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.723,-0.965],[2.552,2.834]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182185-amsterdam",
  name: "Pand 12182185 (Amsterdam)",
  description: "Pand 12182185 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
