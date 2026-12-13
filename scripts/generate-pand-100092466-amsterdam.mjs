// Pand 100092466 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092466",
  origin: [121085.92,486249.32],
  groundHeight: 43.848,
  groundSamplePoints: [[-0.687,-3.063],[1.031,-3.434],[-2.405,-2.692],[-0.908,-4.09]],
  groundNapM: 0.858,
  parts: [
  {
    vertices: [
      [3.033,-2.492,-0.55],
      [-3.838,-1.008,-0.55],
      [-2.925,2.522,-0.55],
      [1.088,1.611,-0.55],
      [3.812,0.884,-0.55],
      [3.375,-1.008,-0.55],
      [-3.438,0.54,-0.55],
      [3.375,-1.008,5.109],
      [3.812,0.884,2.609],
      [1.088,1.611,2.486],
      [-2.925,2.522,2.501],
      [-3.438,0.54,5.135],
      [-3.838,-1.008,3.004],
      [3.033,-2.492,3.081],
    ],
    faces: [
      [3,1,6],
      [3,6,2],
      [5,3,4],
      [1,3,0],
      [0,3,5],
      [4,8,5],
      [7,5,8],
      [2,10,9],
      [9,3,2],
      [10,2,6],
      [6,11,10],
      [12,1,0],
      [0,13,12],
      [3,9,4],
      [8,4,9],
      [12,6,1],
      [6,12,11],
      [5,7,13],
      [13,0,5],
      [9,10,11],
      [7,8,9],
      [9,11,7],
      [13,11,12],
      [11,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.838,-1.002],[3.034,-2.485]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.05,0.694]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.812,0.891],[-2.925,2.528]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.51,0.689]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.925,2.528],[-3.838,-1.002]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.92,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.034,-2.485],[3.812,0.891]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.98,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092466-amsterdam",
  name: "Pand 100092466 (Amsterdam)",
  description: "Pand 100092466 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
