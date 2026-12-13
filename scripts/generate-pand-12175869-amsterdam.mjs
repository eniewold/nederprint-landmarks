// Pand 12175869 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175869",
  origin: [121105.82,488571.53],
  groundHeight: 44.707,
  groundSamplePoints: [[3.184,-0.274],[3.107,-1.184],[3.262,0.636],[4.23,-0.363]],
  groundNapM: 1.717,
  parts: [
  {
    vertices: [
      [-1.697,1.959,-0.55],
      [1.991,1.651,-0.55],
      [1.701,-1.742,-0.55],
      [1.381,-1.754,-0.55],
      [1.378,-1.962,-0.55],
      [-2.006,-1.672,-0.55],
      [1.991,1.651,2.538],
      [-1.697,1.959,2.776],
      [-2.006,-1.672,2.811],
      [1.378,-1.962,2.593],
      [1.381,-1.754,2.592],
      [1.701,-1.742,2.571],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [0,3,5],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,4],
      [9,4,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,3,2],
      [3,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.684,-1.979],[1.994,1.66]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.693,1.968],[-2.002,-1.664]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.002,-1.664],[1.684,-1.979]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175869-amsterdam",
  name: "Pand 12175869 (Amsterdam)",
  description: "Pand 12175869 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
