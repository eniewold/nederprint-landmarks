// Pand 12175868 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175868",
  origin: [121105.09,488562.78],
  groundHeight: 44.686,
  groundSamplePoints: [[3.193,-0.267],[3.132,-0.989],[3.254,0.455],[4.24,-0.356]],
  groundNapM: 1.696,
  parts: [
  {
    vertices: [
      [-1.72,1.592,-0.55],
      [1.966,1.281,-0.55],
      [1.783,-0.886,-0.55],
      [0.56,-0.921,-0.55],
      [0.511,-1.504,-0.55],
      [-1.965,-1.295,-0.55],
      [0.751,1.384,-0.55],
      [0.56,-0.921,2.864],
      [1.783,-0.886,2.281],
      [-1.965,-1.295,2.439],
      [0.511,-1.504,2.867],
      [1.966,1.281,2.268],
      [-1.72,1.592,2.424],
      [0.751,1.384,2.852],
    ],
    faces: [
      [2,6,1],
      [6,2,3],
      [3,4,5],
      [3,0,6],
      [0,3,5],
      [8,3,2],
      [3,8,7],
      [9,5,4],
      [4,10,9],
      [3,7,4],
      [10,4,7],
      [1,11,2],
      [8,2,11],
      [12,0,5],
      [5,9,12],
      [6,13,11],
      [11,1,6],
      [0,12,6],
      [13,6,12],
      [7,8,13],
      [11,13,8],
      [9,10,7],
      [13,12,7],
      [9,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.961,-1.287],[1.726,-1.597]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175868-amsterdam",
  name: "Pand 12175868 (Amsterdam)",
  description: "Pand 12175868 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
