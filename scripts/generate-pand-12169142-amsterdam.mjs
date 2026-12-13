// Pand 12169142 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169142",
  origin: [120849.32,487002.91],
  groundHeight: 43.894,
  groundSamplePoints: [[-0.678,-3.878],[0.447,-3.951],[-1.802,-3.805],[-0.746,-4.926]],
  groundNapM: 0.904,
  parts: [
  {
    vertices: [
      [-2.502,2.801,-0.55],
      [1.996,2.509,-0.55],
      [1.885,0.811,-0.55],
      [2.55,0.767,-0.55],
      [3.533,-1.009,-0.55],
      [3.508,-1.398,-0.55],
      [1.749,-1.285,-0.55],
      [1.659,-2.661,-0.55],
      [-2.838,-2.37,-0.55],
      [-2.838,-2.37,3.107],
      [1.659,-2.661,2.527],
      [1.749,-1.285,2.502],
      [1.996,2.509,2.433],
      [-2.502,2.801,3.014],
      [1.885,0.811,2.464],
      [3.508,-1.398,2.275],
      [2.55,0.767,2.378],
      [3.533,-1.009,2.268],
    ],
    faces: [
      [0,1,2],
      [6,3,4],
      [4,5,6],
      [6,7,8],
      [8,0,2],
      [3,6,2],
      [6,8,2],
      [10,8,7],
      [8,10,9],
      [6,11,7],
      [10,7,11],
      [0,13,12],
      [12,1,0],
      [1,12,2],
      [14,2,12],
      [13,0,8],
      [8,9,13],
      [15,6,5],
      [6,15,11],
      [2,14,16],
      [16,3,2],
      [3,16,17],
      [17,4,3],
      [4,17,5],
      [15,5,17],
      [9,10,11],
      [12,13,14],
      [17,16,11],
      [11,15,17],
      [9,14,13],
      [14,11,16],
      [14,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.839,-2.385],[1.659,-2.677]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.96,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169142-amsterdam",
  name: "Pand 12169142 (Amsterdam)",
  description: "Pand 12169142 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
