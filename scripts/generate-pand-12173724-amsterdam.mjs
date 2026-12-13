// Pand 12173724 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173724",
  origin: [120685.04,488087.14],
  groundHeight: 43.685,
  groundSamplePoints: [[-2.483,-0.606],[-2.636,0.026],[-2.329,-1.237],[-3.503,-0.854]],
  groundNapM: 0.695,
  parts: [
  {
    vertices: [
      [-1.478,0.988,-0.55],
      [0.874,1.56,-0.55],
      [1.487,-0.966,-0.55],
      [-0.863,-1.538,-0.55],
      [0.874,1.56,6.043],
      [-1.478,0.988,5.952],
      [1.487,-0.966,6.021],
      [-0.863,-1.538,5.93],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.478,0.976],[-0.864,-1.55]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.04,0.72],[4.12,5.28,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173724-amsterdam",
  name: "Pand 12173724 (Amsterdam)",
  description: "Pand 12173724 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
