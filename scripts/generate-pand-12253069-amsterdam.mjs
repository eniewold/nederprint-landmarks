// Pand 12253069 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253069",
  origin: [121132.4,487939.61],
  groundHeight: 44.169,
  groundSamplePoints: [[-3.012,1.731],[-3.711,0.521],[-2.314,2.941],[-3.922,2.256]],
  groundNapM: 1.179,
  parts: [
  {
    vertices: [
      [-0.445,3.469,-0.55],
      [3.241,1.355,-0.55],
      [0.429,-3.487,-0.55],
      [-3.24,-1.369,-0.55],
      [3.241,1.355,2.538],
      [-0.445,3.469,3.152],
      [0.429,-3.487,2.525],
      [-3.24,-1.369,3.136],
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
    line: [[-0.446,3.475],[-3.241,-1.364]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.42,0.601]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.241,-1.364],[0.427,-3.482]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.98,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12253069-amsterdam",
  name: "Pand 12253069 (Amsterdam)",
  description: "Pand 12253069 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
