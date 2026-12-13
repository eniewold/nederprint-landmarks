// Pand 12176853 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176853",
  origin: [120861.3,487203.9],
  groundHeight: 44.277,
  groundSamplePoints: [[3.146,1.32],[3.158,2.639],[3.135,0.002],[4.196,1.311]],
  groundNapM: 1.287,
  parts: [
  {
    vertices: [
      [1.948,1.349,-0.55],
      [1.774,-1.29,-0.55],
      [1.473,-1.269,-0.55],
      [1.282,-4.175,-0.55],
      [-1.914,-3.964,-0.55],
      [-1.375,4.195,-0.55],
      [1.82,3.984,-0.55],
      [1.647,1.369,-0.55],
      [-1.375,4.195,3.328],
      [-1.914,-3.964,3.416],
      [1.282,-4.175,3.406],
      [1.473,-1.269,3.375],
      [1.647,1.369,3.346],
      [1.82,3.984,3.318],
      [1.948,1.349,3.345],
      [1.774,-1.29,3.374],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [7,5,6],
      [7,0,2],
      [2,5,7],
      [5,2,4],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [2,11,3],
      [10,3,11],
      [6,13,7],
      [12,7,13],
      [7,12,14],
      [14,0,7],
      [5,8,13],
      [13,6,5],
      [15,2,1],
      [2,15,11],
      [0,14,1],
      [15,1,14],
      [9,10,11],
      [13,8,12],
      [15,14,11],
      [12,8,11],
      [12,11,14],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.773,-1.304],[1.82,3.969]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.65,0.572]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.82,3.969],[-1.376,4.18]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176853-amsterdam",
  name: "Pand 12176853 (Amsterdam)",
  description: "Pand 12176853 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
