// Pand 12179242 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179242",
  origin: [121433.45,486161.89],
  groundHeight: 43.815,
  groundSamplePoints: [[-0.667,-2.93],[0.526,-3.204],[-1.86,-2.657],[-0.901,-3.954]],
  groundNapM: 0.825,
  parts: [
  {
    vertices: [
      [-2.015,2.164,-0.55],
      [2.759,1.072,-0.55],
      [2.02,-2.148,-0.55],
      [-2.753,-1.055,-0.55],
      [2.759,1.072,2.547],
      [-2.015,2.164,2.586],
      [2.02,-2.148,2.804],
      [-2.753,-1.055,2.843],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-2.752,-1.068],[2.021,-2.161]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.11,0.532]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.759,1.059],[-2.014,2.152]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.92,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.014,2.152],[-2.752,-1.068]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.021,-2.161],[2.759,1.059]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179242-amsterdam",
  name: "Pand 12179242 (Amsterdam)",
  description: "Pand 12179242 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
