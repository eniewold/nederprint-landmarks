// Pand 12176755 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176755",
  origin: [121213.14,486427.93],
  groundHeight: 44.304,
  groundSamplePoints: [[0.707,3.132],[6.173,1.927],[-4.759,4.337],[0.933,4.157]],
  groundNapM: 1.314,
  parts: [
  {
    vertices: [
      [11.351,-0.59,-0.55],
      [10.522,-4.22,-0.55],
      [-11.343,0.6,-0.55],
      [-10.515,4.229,-0.55],
      [10.522,-4.22,2.599],
      [11.351,-0.59,2.704],
      [-10.515,4.229,2.685],
      [-11.343,0.6,2.581],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.349,-0.596],[-10.516,4.223]],
    margin: 0.44,
    bays: 10,
    entrance: 0,
    storeys: [[0.53,2.0,0.563]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-11.345,0.593],[10.52,-4.226]],
    margin: 0.44,
    bays: 10,
    entrance: -1,
    storeys: [[0.53,1.92,0.563]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-10.516,4.223],[-11.345,0.593]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[10.52,-4.226],[11.349,-0.596]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176755-amsterdam",
  name: "Pand 12176755 (Amsterdam)",
  description: "Pand 12176755 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 10 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
