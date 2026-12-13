// Pand 12179344 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179344",
  origin: [121392.62,486537.98],
  groundHeight: 43.883,
  groundSamplePoints: [[-0.981,-4.242],[-2.727,-3.819],[0.765,-4.666],[-1.229,-5.263]],
  groundNapM: 0.893,
  parts: [
  {
    vertices: [
      [2.83,-3.771,-0.55],
      [-4.153,-2.077,-0.55],
      [-2.829,3.777,-0.55],
      [4.154,2.081,-0.55],
      [-4.153,-2.077,3.047],
      [2.83,-3.771,3.046],
      [4.154,2.081,3.152],
      [-2.829,3.777,3.153],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.154,-2.083],[2.829,-3.778]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.38,0.553]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.829,3.77],[-4.154,-2.083]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.39,0.633]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.829,-3.778],[4.154,2.074]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.39,0.633]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179344-amsterdam",
  name: "Pand 12179344 (Amsterdam)",
  description: "Pand 12179344 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
