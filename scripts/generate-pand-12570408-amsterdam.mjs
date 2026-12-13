// Pand 12570408 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012570408",
  origin: [121138.85,487942.36],
  groundHeight: 44.244,
  groundSamplePoints: [[2.98,-1.712],[3.684,-0.478],[2.276,-2.945],[3.892,-2.232]],
  groundNapM: 1.254,
  parts: [
  {
    vertices: [
      [-3.209,-1.395,-0.55],
      [-0.42,3.494,-0.55],
      [-0.005,3.256,-0.55],
      [-0.091,3.148,-0.55],
      [3.18,1.355,-0.55],
      [0.401,-3.515,-0.55],
      [-0.42,3.494,3.137],
      [-3.209,-1.395,3.168],
      [0.401,-3.515,3.141],
      [3.18,1.355,3.111],
      [-0.091,3.148,3.135],
      [-0.005,3.256,3.134],
    ],
    faces: [
      [1,2,3],
      [3,4,5],
      [3,0,1],
      [0,3,5],
      [6,1,0],
      [0,7,6],
      [4,9,5],
      [8,5,9],
      [3,10,9],
      [9,4,3],
      [2,11,3],
      [10,3,11],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [10,11,6],
      [8,9,10],
      [6,7,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.4,-3.51],[3.215,1.424]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.44,0.608]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.215,1.424],[-0.421,3.499]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.44,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12570408-amsterdam",
  name: "Pand 12570408 (Amsterdam)",
  description: "Pand 12570408 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
