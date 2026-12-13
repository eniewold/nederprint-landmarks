// Pand 12177418 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177418",
  origin: [121040.57,488062.32],
  groundHeight: 43.726,
  groundSamplePoints: [[-3.287,2.077],[-3.005,2.589],[-3.57,1.564],[-4.207,2.584]],
  groundNapM: 0.736,
  parts: [
  {
    vertices: [
      [0.755,-3.301,-0.55],
      [-3.061,-1.135,-0.55],
      [-2.241,0.212,-0.55],
      [-2.671,0.411,-0.55],
      [-1.54,2.462,-0.55],
      [-1.09,2.191,-0.55],
      [-0.439,3.221,-0.55],
      [3.22,0.963,-0.55],
      [-1.319,-2.125,-0.55],
      [1.201,2.209,-0.55],
      [-1.09,2.191,2.67],
      [-1.54,2.462,2.119],
      [3.22,0.963,4.028],
      [1.201,2.209,4.757],
      [-2.671,0.411,2.148],
      [-2.241,0.212,2.645],
      [-1.319,-2.125,4.699],
      [0.755,-3.301,3.968],
      [-3.061,-1.135,2.593],
      [-0.439,3.221,2.732],
    ],
    faces: [
      [7,0,8],
      [8,1,2],
      [2,3,4],
      [5,6,9],
      [9,7,8],
      [5,2,4],
      [2,9,8],
      [9,2,5],
      [4,11,5],
      [10,5,11],
      [9,13,12],
      [12,7,9],
      [14,3,2],
      [2,15,14],
      [11,4,3],
      [3,14,11],
      [17,8,0],
      [8,17,16],
      [7,12,17],
      [17,0,7],
      [18,1,8],
      [8,16,18],
      [18,2,1],
      [2,18,15],
      [6,19,9],
      [13,9,19],
      [10,6,5],
      [6,10,19],
      [13,16,12],
      [17,12,16],
      [16,13,15],
      [15,18,16],
      [11,14,15],
      [19,10,13],
      [11,15,10],
      [10,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.54,2.45],[-2.67,0.4]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177418-amsterdam",
  name: "Pand 12177418 (Amsterdam)",
  description: "Pand 12177418 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
