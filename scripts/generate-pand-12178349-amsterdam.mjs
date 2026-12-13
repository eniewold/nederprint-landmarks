// Pand 12178349 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178349",
  origin: [121701.78,485910.88],
  groundHeight: 44.283,
  groundSamplePoints: [[2.58,0.664],[2.34,1.595],[2.82,-0.267],[3.597,0.926]],
  groundNapM: 1.293,
  parts: [
  {
    vertices: [
      [1.716,-1.387,-0.55],
      [1.533,-1.502,-0.55],
      [1.55,-1.586,-0.55],
      [-0.79,-2.195,-0.55],
      [-1.75,1.53,-0.55],
      [0.794,2.19,-0.55],
      [1.716,-1.387,2.962],
      [0.794,2.19,2.942],
      [-0.79,-2.195,2.942],
      [1.55,-1.586,2.962],
      [1.533,-1.502,2.961],
      [-1.75,1.53,2.921],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [5,7,0],
      [6,0,7],
      [8,3,2],
      [2,9,8],
      [1,10,2],
      [9,2,10],
      [4,11,5],
      [7,5,11],
      [11,4,3],
      [3,8,11],
      [10,1,0],
      [0,6,10],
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
    line: [[1.753,-1.535],[0.793,2.189]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.26,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.75,1.528],[-0.791,-2.196]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.25,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178349-amsterdam",
  name: "Pand 12178349 (Amsterdam)",
  description: "Pand 12178349 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
