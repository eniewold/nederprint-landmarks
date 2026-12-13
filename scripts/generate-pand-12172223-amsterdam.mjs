// Pand 12172223 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172223",
  origin: [120766.91,486606.9],
  groundHeight: 43.428,
  groundSamplePoints: [[2.174,2.319],[0.804,3.589],[3.544,1.05],[2.888,3.089]],
  groundNapM: 0.438,
  parts: [
  {
    vertices: [
      [3.996,-1.225,-0.55],
      [1.481,-3.888,-0.55],
      [-4.008,1.2,-0.55],
      [-1.483,3.854,-0.55],
      [1.481,-3.888,3.221],
      [3.996,-1.225,3.155],
      [-1.483,3.854,3.121],
      [-4.008,1.2,3.186],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.996,-1.21],[-1.483,3.868]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.46,0.572]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.009,1.214],[1.48,-3.873]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.51,0.573]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.483,3.868],[-4.009,1.214]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.46,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.48,-3.873],[3.996,-1.21]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.49,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172223-amsterdam",
  name: "Pand 12172223 (Amsterdam)",
  description: "Pand 12172223 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
