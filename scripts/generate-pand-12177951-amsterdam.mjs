// Pand 12177951 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177951",
  origin: [121810.32,487431.04],
  groundHeight: 44.938,
  groundSamplePoints: [[2.896,-1.578],[3.429,-0.58],[2.363,-2.576],[3.822,-2.073]],
  groundNapM: 1.948,
  parts: [
  {
    vertices: [
      [0.64,-2.933,-0.55],
      [-2.802,-0.998,-0.55],
      [-0.596,2.923,-0.55],
      [2.771,1.057,-0.55],
      [-2.802,-0.998,7.372],
      [0.64,-2.933,7.386],
      [2.771,1.057,7.516],
      [-0.596,2.923,7.501],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.639,-2.938],[2.771,1.054]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.96,0.72],[5.04,6.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.803,-1.002],[0.639,-2.938]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.95,0.72],[5.03,6.71,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.597,2.92],[-2.803,-1.002]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.95,0.72],[5.03,6.72,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177951-amsterdam",
  name: "Pand 12177951 (Amsterdam)",
  description: "Pand 12177951 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
