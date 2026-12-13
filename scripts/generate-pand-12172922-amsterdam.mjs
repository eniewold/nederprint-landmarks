// Pand 12172922 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172922",
  origin: [120809.67,487704.51],
  groundHeight: 43.962,
  groundSamplePoints: [[1.423,2.472],[2.615,1.784],[0.232,3.16],[1.948,3.381]],
  groundNapM: 0.972,
  parts: [
  {
    vertices: [
      [-1.969,2.103,-0.55],
      [-1.759,1.979,-0.55],
      [-1.375,2.535,-0.55],
      [3.134,-0.066,-0.55],
      [1.634,-2.666,-0.55],
      [-3.134,0.085,-0.55],
      [-1.969,2.103,2.484],
      [-3.134,0.085,2.502],
      [3.134,-0.066,2.464],
      [-1.375,2.535,2.478],
      [-1.759,1.979,2.483],
      [1.634,-2.666,2.487],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [6,0,5],
      [5,7,6],
      [2,9,8],
      [8,3,2],
      [9,2,1],
      [1,10,9],
      [11,5,4],
      [5,11,7],
      [3,8,4],
      [11,4,8],
      [0,6,10],
      [10,1,0],
      [8,9,10],
      [7,11,10],
      [10,6,7],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.132,-0.073],[-1.635,2.678]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.79,0.593]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.135,0.079],[1.632,-2.673]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.81,0.593]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172922-amsterdam",
  name: "Pand 12172922 (Amsterdam)",
  description: "Pand 12172922 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
